"use client";

import { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import { Download, Printer, X } from "lucide-react";
import Button from "@@/components/ui/button";
import type { QrCode } from "@@/lib/types/qr";

interface QrPreviewDialogProps {
  qrCode: QrCode;
  baseUrl: string;
  onClose: () => void;
}

export default function QrPreviewDialog({
  qrCode,
  baseUrl,
  onClose,
}: QrPreviewDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [dataUrl, setDataUrl] = useState<string>("");
  const [error, setError] = useState("");

  const qrUrl = `${baseUrl}/qr/${qrCode.slug}`;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    return () => { if (dialog.open) dialog.close(); };
  }, []);

  useEffect(() => {
    QRCode.toDataURL(qrUrl, {
      width: 400,
      margin: 2,
      color: { dark: "#0f172a", light: "#ffffff" },
      errorCorrectionLevel: "H",
    })
      .then(setDataUrl)
      .catch(() => setError("تعذّر توليد رمز QR."));
  }, [qrUrl]);

  const handleDownload = () => {
    if (!dataUrl) return;
    const anchor = document.createElement("a");
    anchor.href = dataUrl;
    anchor.download = `qr-${qrCode.slug}-${qrCode.label.replace(/\s+/g, "-")}.png`;
    anchor.click();
  };

  const handlePrint = () => {
    if (!dataUrl) return;
    const win = window.open("", "_blank");
    if (!win) return;
    win.document.write(`
      <!DOCTYPE html>
      <html dir="rtl" lang="ar">
        <head>
          <title>طباعة رمز QR — ${qrCode.label}</title>
          <style>
            body { margin: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 100vh; font-family: sans-serif; }
            img { width: 300px; height: 300px; }
            p { margin-top: 12px; font-size: 16px; color: #0f172a; }
            small { font-size: 12px; color: #64748b; direction: ltr; }
          </style>
        </head>
        <body>
          <img src="${dataUrl}" alt="رمز QR" />
          <p>${qrCode.label}</p>
          <small>${qrUrl}</small>
          <script>window.onload = () => { window.print(); window.close(); }<\/script>
        </body>
      </html>
    `);
    win.document.close();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="qr-preview-title"
      onClose={() => { if (!dialogRef.current?.open) onClose(); }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-2xl border border-line bg-surface p-0 text-ink shadow-raised backdrop:bg-ink/50"
    >
      <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4">
        <h2 id="qr-preview-title" className="text-lg font-bold text-ink">
          رمز QR — {qrCode.label}
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="إغلاق"
          className="rounded-lg p-2 text-muted transition-colors hover:bg-canvas hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
        >
          <X aria-hidden className="h-5 w-5" />
        </button>
      </div>

      <div className="flex flex-col items-center gap-4 p-6">
        {error ? (
          <p className="text-sm text-danger">{error}</p>
        ) : dataUrl ? (
          <>
            <img
              src={dataUrl}
              alt={`رمز QR لـ ${qrCode.label}`}
              className="h-56 w-56 rounded-xl border border-line"
            />
            <div className="w-full rounded-lg bg-canvas px-3 py-2 text-center">
              <p className="text-xs text-muted">الرابط الدائم للرمز</p>
              <p
                className="mt-1 break-all text-xs font-medium text-brand-strong"
                dir="ltr"
              >
                {qrUrl}
              </p>
            </div>
            <div className="w-full rounded-lg bg-canvas px-3 py-2">
              <p className="text-xs text-muted">رابط الوجهة الحالي</p>
              <p
                className="mt-1 break-all text-xs text-body"
                dir="ltr"
              >
                {qrCode.destinationUrl}
              </p>
            </div>
          </>
        ) : (
          <div className="h-56 w-56 animate-pulse rounded-xl bg-brand-subtle" aria-label="جارٍ التوليد" />
        )}

        <div className="flex w-full gap-3">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            className="flex-1"
            onClick={handlePrint}
            disabled={!dataUrl}
          >
            <Printer aria-hidden className="h-4 w-4" />
            طباعة
          </Button>
          <Button
            type="button"
            size="sm"
            className="flex-1"
            onClick={handleDownload}
            disabled={!dataUrl}
          >
            <Download aria-hidden className="h-4 w-4" />
            تحميل PNG
          </Button>
        </div>
      </div>
    </dialog>
  );
}
