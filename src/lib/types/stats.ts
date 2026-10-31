import type { Book } from "./book";

export interface PlatformStats {
  totalBooks: number;
  totalAdmins: number;
  totalUsers: number;
  mostDownloadedBook: Pick<
    Book,
    "id" | "title" | "author" | "coverUrl" | "downloadCount"
  > | null;
}
