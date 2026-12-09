import { Download } from "lucide-react";
import { DOWNLOAD_URL } from "../lib/product";
import { cx } from "./layout";

/** The primary action: a white pill linking the DMG hosted in public/. */
export function DownloadButton({ className, label = "Download for Mac" }: { className?: string; label?: string }) {
  return (
    <a
      href={DOWNLOAD_URL}
      download
      className={cx(
        "inline-flex h-12 w-fit items-center justify-center gap-2 rounded-full bg-ink px-7 text-[15px] font-medium whitespace-nowrap text-black shadow-[0_1px_0_rgba(255,255,255,0.6)_inset,0_8px_28px_-8px_rgba(255,255,255,0.3)] transition-[background-color,transform] duration-150 select-none hover:bg-white active:scale-[0.98]",
        className,
      )}
    >
      <Download aria-hidden className="size-4" strokeWidth={2.25} />
      {label}
    </a>
  );
}
