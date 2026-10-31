import { isAxiosError } from "axios";
import http from "@/lib/http/client";
import { getErrorMessage } from "@/lib/getErrorMessage";

export async function downloadBookPdf(
  bookId: string,
  fileName: string,
): Promise<void> {
  let blob: Blob;
  try {
    const response = await http.get<Blob>(
      `/books/${encodeURIComponent(bookId)}/download`,
      { responseType: "blob" },
    );
    blob = response.data;
  } catch (error) {
    // The request used `responseType: "blob"`, so a JSON error body arrives as a
    // Blob rather than a parsed object. Normalize it into an Error with a
    // readable message so callers can surface it with `getErrorMessage`.
    throw await toDownloadError(error);
  }

  triggerBlobDownload(blob, fileName || "book.pdf");
}

/**
 * Reads an error response that arrived as a Blob (because the request used
 * `responseType: "blob"`) and turns it into an `Error` carrying the server's
 * Arabic message. Falls back to the generic handler for non-JSON failures.
 */
async function toDownloadError(error: unknown): Promise<Error> {
  if (isAxiosError(error) && error.response?.data instanceof Blob) {
    try {
      const parsed = JSON.parse(await error.response.data.text()) as {
        message?: string;
      };
      if (parsed?.message) return new Error(parsed.message);
    } catch {
      // Body wasn't JSON — fall through to the generic message.
    }
  }
  return new Error(getErrorMessage(error));
}

/** Creates a temporary link and clicks it to save the blob as a file. */
function triggerBlobDownload(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}
