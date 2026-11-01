import { randomUUID } from "node:crypto";
import { mkdir, readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { isValidObjectId } from "mongoose";
import type { Book, BookFields } from "@@/lib/types/book";
import type { PaginatedResult } from "@@/lib/types/pagination";
import type { PaginationParams } from "@server/api/pagination";
import { connectToDatabase } from "@server/db/mongoose";
import BookModel, { type IBook } from "@server/models/Book";

const storageDirectory = path.join(process.cwd(), "storage", "books");
const pdfLimit = 50 * 1024 * 1024;
const coverLimit = 5 * 1024 * 1024;

type UploadKind = "pdf" | "cover";

interface StoredUpload {
  storageName: string;
  fileName: string;
  contentType: string;
  size: number;
  contents: Uint8Array;
}

export class BookServiceError extends Error {
  constructor(
    message: string,
    readonly status: 400 | 404,
  ) {
    super(message);
    this.name = "BookServiceError";
  }
}

function toBookResponse(book: IBook): Book {
  const id = book._id.toString();
  return {
    id,
    title: book.title,
    description: book.description,
    author: book.author,
    category: book.category,
    coverFileName: book.coverFileName ?? "",
    pdfFileName: book.pdfFileName,
    pdfSize: book.pdfSize,
    downloadCount: book.downloadCount ?? 0,
    createdAt: book.createdAt.toISOString(),
    coverUrl: book.coverStorageName ? `/api/books/${id}/cover` : null,
    pdfUrl: `/api/books/${id}/download`,
  };
}

async function prepareUpload(file: File, kind: UploadKind): Promise<StoredUpload> {
  const isPdf = kind === "pdf";
  const allowedTypes = isPdf
    ? ["application/pdf"]
    : ["image/jpeg", "image/png", "image/webp"];
  const limit = isPdf ? pdfLimit : coverLimit;

  if (!allowedTypes.includes(file.type)) {
    throw new BookServiceError(
      isPdf
        ? "يجب أن يكون ملف الكتاب بصيغة PDF."
        : "يجب أن تكون صورة الغلاف بصيغة JPG أو PNG أو WebP.",
      400,
    );
  }
  if (file.size === 0 || file.size > limit) {
    throw new BookServiceError(
      isPdf
        ? "حجم ملف PDF غير صالح أو يتجاوز 50 ميجابايت."
        : "حجم صورة الغلاف غير صالح أو يتجاوز 5 ميجابايت.",
      400,
    );
  }

  const contents = new Uint8Array(await file.arrayBuffer());
  const validSignature = isPdf
    ? new TextDecoder().decode(contents.subarray(0, 5)) === "%PDF-"
    : file.type === "image/jpeg"
      ? contents[0] === 0xff && contents[1] === 0xd8 && contents[2] === 0xff
      : file.type === "image/png"
        ? contents.subarray(0, 8).join(",") === "137,80,78,71,13,10,26,10"
        : new TextDecoder().decode(contents.subarray(0, 4)) === "RIFF" &&
          new TextDecoder().decode(contents.subarray(8, 12)) === "WEBP";

  if (!validSignature) {
    throw new BookServiceError("محتوى الملف لا يطابق نوعه.", 400);
  }

  const extension = isPdf
    ? "pdf"
    : file.type === "image/jpeg"
      ? "jpg"
      : file.type === "image/png"
        ? "png"
        : "webp";

  return {
    storageName: `${randomUUID().replaceAll("-", "")}.${extension}`,
    fileName: path.basename(file.name) || (isPdf ? "book.pdf" : `cover.${extension}`),
    contentType: file.type,
    size: file.size,
    contents,
  };
}

async function writeUpload(upload: StoredUpload): Promise<void> {
  await mkdir(storageDirectory, { recursive: true });
  await writeFile(path.join(storageDirectory, upload.storageName), upload.contents, {
    flag: "wx",
  });
}

async function removeStoredFiles(fileNames: Array<string | undefined>): Promise<void> {
  for (const fileName of fileNames) {
    if (!fileName) continue;
    try {
      await unlink(path.join(storageDirectory, fileName));
    } catch (error) {
      if (
        error &&
        typeof error === "object" &&
        "code" in error &&
        error.code === "ENOENT"
      ) {
        continue;
      }
      console.error("[books] Failed to remove stored file", fileName, error);
    }
  }
}

async function findBook(id: string): Promise<IBook> {
  if (!isValidObjectId(id)) {
    throw new BookServiceError("معرّف الكتاب غير صالح.", 400);
  }
  await connectToDatabase();
  const book = await BookModel.findById(id);
  if (!book) throw new BookServiceError("الكتاب غير موجود.", 404);
  return book;
}

export async function listBooks(
  params: PaginationParams,
): Promise<PaginatedResult<Book>> {
  await connectToDatabase();
  const search = params.search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const filter = search
    ? {
        $or: ["title", "author", "category"].map((field) => ({
          [field]: { $regex: search, $options: "i" },
        })),
      }
    : {};
  const total = await BookModel.countDocuments(filter);
  const totalPages = Math.ceil(total / params.limit);
  const page = Math.min(params.page, Math.max(totalPages, 1));
  const books = await BookModel.find(filter)
    .sort({ createdAt: -1, _id: -1 })
    .skip((page - 1) * params.limit)
    .limit(params.limit);

  return {
    items: books.map(toBookResponse),
    pagination: { page, pageSize: params.limit, total, totalPages },
  };
}

export async function getBook(id: string): Promise<Book> {
  return toBookResponse(await findBook(id));
}

export async function createBook(
  fields: BookFields,
  pdfFile: File,
  coverFile?: File,
): Promise<Book> {
  const pdf = await prepareUpload(pdfFile, "pdf");
  const cover = coverFile ? await prepareUpload(coverFile, "cover") : undefined;
  const writtenFiles: string[] = [];

  try {
    await writeUpload(pdf);
    writtenFiles.push(pdf.storageName);
    if (cover) {
      await writeUpload(cover);
      writtenFiles.push(cover.storageName);
    }

    await connectToDatabase();
    const book = await BookModel.create({
      ...fields,
      category: fields.category || "غير مصنف",
      pdfFileName: pdf.fileName,
      pdfStorageName: pdf.storageName,
      pdfSize: pdf.size,
      ...(cover
        ? {
            coverFileName: cover.fileName,
            coverStorageName: cover.storageName,
            coverContentType: cover.contentType,
          }
        : {}),
    });
    return toBookResponse(book);
  } catch (error) {
    await removeStoredFiles(writtenFiles);
    throw error;
  }
}

export async function updateBook(
  id: string,
  fields: BookFields,
  pdfFile?: File,
  coverFile?: File,
): Promise<Book> {
  const book = await findBook(id);
  const pdf = pdfFile ? await prepareUpload(pdfFile, "pdf") : undefined;
  const cover = coverFile ? await prepareUpload(coverFile, "cover") : undefined;
  const writtenFiles: string[] = [];
  const previousFiles = [
    pdf ? book.pdfStorageName : undefined,
    cover ? book.coverStorageName : undefined,
  ];

  try {
    if (pdf) {
      await writeUpload(pdf);
      writtenFiles.push(pdf.storageName);
    }
    if (cover) {
      await writeUpload(cover);
      writtenFiles.push(cover.storageName);
    }

    book.title = fields.title;
    book.description = fields.description;
    book.author = fields.author;
    book.category = fields.category || "غير مصنف";
    if (pdf) {
      book.pdfFileName = pdf.fileName;
      book.pdfStorageName = pdf.storageName;
      book.pdfSize = pdf.size;
    }
    if (cover) {
      book.coverFileName = cover.fileName;
      book.coverStorageName = cover.storageName;
      book.coverContentType = cover.contentType;
    }
    await book.save();
  } catch (error) {
    await removeStoredFiles(writtenFiles);
    throw error;
  }

  await removeStoredFiles(previousFiles);
  return toBookResponse(book);
}

export async function deleteBook(id: string): Promise<void> {
  const book = await findBook(id);
  await book.deleteOne();
  await removeStoredFiles([book.pdfStorageName, book.coverStorageName]);
}

export async function incrementDownload(id: string): Promise<void> {
  if (!isValidObjectId(id)) return;
  await connectToDatabase();
  await BookModel.findByIdAndUpdate(id, { $inc: { downloadCount: 1 } });
}

export async function readBookAsset(
  id: string,
  kind: "cover" | "pdf",
): Promise<{ contents: ArrayBuffer; contentType: string; fileName: string }> {
  const book = await findBook(id);
  const storageName =
    kind === "pdf" ? book.pdfStorageName : book.coverStorageName;
  const fileName = kind === "pdf" ? book.pdfFileName : book.coverFileName;
  const contentType =
    kind === "pdf" ? "application/pdf" : book.coverContentType;

  if (!storageName || !fileName || !contentType) {
    throw new BookServiceError("الملف المطلوب غير متوفر.", 404);
  }
  if (!/^[a-f0-9]{32}\.(pdf|jpg|png|webp)$/.test(storageName)) {
    throw new Error("Invalid stored book filename");
  }

  try {
    const fileContents = await readFile(path.join(storageDirectory, storageName));
    const contents = new ArrayBuffer(fileContents.byteLength);
    new Uint8Array(contents).set(fileContents);
    return {
      contents,
      contentType,
      fileName,
    };
  } catch (error) {
    if (
      error &&
      typeof error === "object" &&
      "code" in error &&
      error.code === "ENOENT"
    ) {
      throw new BookServiceError("الملف المطلوب غير موجود على الخادم.", 404);
    }
    throw error;
  }
}
