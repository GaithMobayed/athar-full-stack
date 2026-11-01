import { randomUUID } from "node:crypto";
import { mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const ADMIN_COUNT = 12;
const BOOK_COUNT = 36;
const QR_CODE_COUNT = 25;
const storageDirectory = path.join(process.cwd(), "storage", "books");

function makeMockPdf(index: number): Buffer {
  const title = `Athar pagination sample book ${String(index).padStart(2, "0")}`;
  const stream = `BT /F1 14 Tf 50 750 Td (${title}) Tj ET`;
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    `<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}\nendstream`,
  ];

  let document = "%PDF-1.4\n";
  const offsets = [0];
  for (const [index, object] of objects.entries()) {
    offsets.push(Buffer.byteLength(document));
    document += `${index + 1} 0 obj\n${object}\nendobj\n`;
  }

  const crossReferenceOffset = Buffer.byteLength(document);
  document += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  document += offsets
    .slice(1)
    .map((offset) => `${String(offset).padStart(10, "0")} 00000 n \n`)
    .join("");
  document += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${crossReferenceOffset}\n%%EOF\n`;
  return Buffer.from(document, "ascii");
}

async function seedMockData() {
  if (process.env.NODE_ENV === "production") {
    throw new Error("Mock data seeding is disabled in production.");
  }
  if (process.env.SEED_MOCK_DATA !== "true" || !process.argv.includes("--confirm")) {
    throw new Error(
      "To seed mock data, set SEED_MOCK_DATA=true and pass --confirm.",
    );
  }

  const adminPassword = process.env.SEED_MOCK_ADMIN_PASSWORD;
  if (!adminPassword || adminPassword.length < 8) {
    throw new Error(
      "Set SEED_MOCK_ADMIN_PASSWORD to a password with at least 8 characters.",
    );
  }

  const [{ connectToDatabase }, { default: User }, { default: Book }, { default: QrCode }, mongoose] =
    await Promise.all([
      import("../src/server/db/mongoose"),
      import("../src/server/models/User"),
      import("../src/server/models/Book"),
      import("../src/server/models/QrCode"),
      import("mongoose"),
    ]);

  await connectToDatabase();

  try {
    const hashedPassword = await bcrypt.hash(adminPassword, 12);
    let adminsCreated = 0;
    let adminConflicts = 0;

    for (let index = 1; index <= ADMIN_COUNT; index++) {
      const suffix = String(index).padStart(2, "0");
      const email = `pagination-admin-${suffix}@athar.test`;
      const existing = await User.findOne({ email });
      if (existing) {
        if (existing.role !== "admin") adminConflicts++;
        continue;
      }

      await User.create({
        name: `مشرف تجريبي ${suffix}`,
        email,
        password: hashedPassword,
        role: "admin",
      });
      adminsCreated++;
    }

    await mkdir(storageDirectory, { recursive: true });
    let booksCreated = 0;
    for (let index = 1; index <= BOOK_COUNT; index++) {
      const suffix = String(index).padStart(2, "0");
      const title = `كتاب تجريبي للترقيم ${suffix}`;
      if (await Book.exists({ title })) continue;

      const pdfStorageName = `${randomUUID().replaceAll("-", "")}.pdf`;
      const pdf = makeMockPdf(index);
      const pdfPath = path.join(storageDirectory, pdfStorageName);
      await writeFile(pdfPath, pdf, { flag: "wx" });

      try {
        await Book.create({
          title,
          description: "ملف تجريبي أُنشئ لاختبار تصفح الكتب والترقيم اللانهائي.",
          author: `مؤلف تجريبي ${String(((index - 1) % 8) + 1).padStart(2, "0")}`,
          category: ["فقه", "حديث", "عقيدة", "تفسير"][(index - 1) % 4],
          pdfFileName: `athar-sample-${suffix}.pdf`,
          pdfStorageName,
          pdfSize: pdf.length,
          downloadCount: (BOOK_COUNT - index) * 7,
        });
      } catch (error) {
        await unlink(pdfPath);
        throw error;
      }
      booksCreated++;
    }

    let qrCodesCreated = 0;
    for (let index = 1; index <= QR_CODE_COUNT; index++) {
      const suffix = String(index).padStart(2, "0");
      const slug = `demo${String(index).padStart(4, "0")}`;
      if (await QrCode.exists({ slug })) continue;

      await QrCode.create({
        slug,
        label: `رمز تجريبي ${suffix}`,
        destinationUrl: `https://example.com/athar-demo/videos/${suffix}`,
      });
      qrCodesCreated++;
    }

    console.log("Mock data seeding complete (existing records were preserved).");
    console.log(`Admins created: ${adminsCreated}/${ADMIN_COUNT}`);
    if (adminConflicts > 0) {
      console.warn(`Admin email conflicts skipped: ${adminConflicts}`);
    }
    console.log(`Books created: ${booksCreated}/${BOOK_COUNT}`);
    console.log(`QR codes created: ${qrCodesCreated}/${QR_CODE_COUNT}`);
    console.log(
      `Test admin emails: pagination-admin-01@athar.test through pagination-admin-${String(ADMIN_COUNT).padStart(2, "0")}@athar.test`,
    );
    console.log("Test admin password: value of SEED_MOCK_ADMIN_PASSWORD");
  } finally {
    await mongoose.disconnect();
  }
}

seedMockData().catch((error: unknown) => {
  console.error("Mock data seeding failed:", error);
  process.exitCode = 1;
});
