import { connectToDatabase } from "@server/db/mongoose";
import BookModel from "@server/models/Book";
import UserModel from "@server/models/User";
import type { PlatformStats } from "@@/lib/types/stats";

export type { PlatformStats };

export async function getStats(): Promise<PlatformStats> {
  await connectToDatabase();

  const [totalBooks, totalAdmins, totalUsers, topBook] = await Promise.all([
    BookModel.countDocuments(),
    UserModel.countDocuments({ role: "admin" }),
    UserModel.countDocuments({ role: "user" }),
    BookModel.findOne().sort({ downloadCount: -1 }).lean(),
  ]);

  const mostDownloadedBook = topBook
    ? {
        id: topBook._id.toString(),
        title: topBook.title,
        author: topBook.author,
        coverUrl: topBook.coverStorageName
          ? `/api/books/${topBook._id.toString()}/cover`
          : null,
        downloadCount: topBook.downloadCount ?? 0,
      }
    : null;

  return { totalBooks, totalAdmins, totalUsers, mostDownloadedBook };
}
