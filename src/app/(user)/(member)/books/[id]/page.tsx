import BookDetailsPage from "@/user-app/books/BookDetailsPage";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <BookDetailsPage bookId={id} />;
}
