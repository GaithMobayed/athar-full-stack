import { randomBytes } from "node:crypto";
import { isValidObjectId } from "mongoose";
import { connectToDatabase } from "@server/db/mongoose";
import QrCodeModel, { type IQrCode } from "@server/models/QrCode";
import type { QrCode, QrCodeCreateInput, QrCodeUpdateInput } from "@@/lib/types/qr";


export class QrServiceError extends Error {
  constructor(
    message: string,
    readonly status: 400 | 404 | 409,
  ) {
    super(message);
    this.name = "QrServiceError";
  }
}


function toQrResponse(qr: IQrCode): QrCode {
  return {
    id: qr._id.toString(),
    slug: qr.slug,
    label: qr.label,
    destinationUrl: qr.destinationUrl,
    createdAt: qr.createdAt.toISOString(),
  };
}

async function generateUniqueSlug(): Promise<string> {
  const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
  for (let attempt = 0; attempt < 10; attempt++) {
    const bytes = randomBytes(8);
    const slug = Array.from(bytes)
      .map((b) => chars[b % chars.length])
      .join("");
    const exists = await QrCodeModel.exists({ slug });
    if (!exists) return slug;
  }
  throw new Error("Failed to generate a unique QR slug after 10 attempts.");
}

async function findById(id: string): Promise<IQrCode> {
  if (!isValidObjectId(id)) {
    throw new QrServiceError("معرّف رمز QR غير صالح.", 400);
  }
  const qr = await QrCodeModel.findById(id);
  if (!qr) throw new QrServiceError("رمز QR غير موجود.", 404);
  return qr;
}


export async function listQrCodes(): Promise<QrCode[]> {
  await connectToDatabase();
  const codes = await QrCodeModel.find().sort({ createdAt: -1 });
  return codes.map(toQrResponse);
}

export async function createQrCode(input: QrCodeCreateInput): Promise<QrCode> {
  await connectToDatabase();
  const slug = await generateUniqueSlug();
  const qr = await QrCodeModel.create({
    slug,
    label: input.label,
    destinationUrl: input.destinationUrl,
  });
  return toQrResponse(qr);
}

export async function updateQrCode(
  id: string,
  input: QrCodeUpdateInput,
): Promise<QrCode> {
  await connectToDatabase();
  const qr = await findById(id);
  if (input.label !== undefined) qr.label = input.label;
  if (input.destinationUrl !== undefined) qr.destinationUrl = input.destinationUrl;
  await qr.save();
  return toQrResponse(qr);
}

export async function deleteQrCode(id: string): Promise<void> {
  await connectToDatabase();
  const qr = await findById(id);
  await qr.deleteOne();
}

export async function resolveQrCode(slug: string): Promise<string | null> {
  await connectToDatabase();
  const qr = await QrCodeModel.findOne({ slug }).lean();
  return qr ? qr.destinationUrl : null;
}
