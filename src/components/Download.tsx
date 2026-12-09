import icon from "../assets/icon.png";
import { cx, DOWNLOAD_URL, VERSION } from "../lib/product";

/** The one action on the page: the app's own icon, what you get, and what it costs. */
export function DownloadButton({ tone = "ink", className }: { tone?: "ink" | "chalk"; className?: string }) {
  return (
    <a
      href={DOWNLOAD_URL}
      download
      className={cx(
        "group inline-flex w-fit items-center gap-3.5 rounded-[18px] py-2.5 pr-6 pl-2.5 transition-transform duration-200 ease-out-soft select-none hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.985]",
        tone === "ink"
          ? "bg-ink text-chalk shadow-[0_18px_40px_-18px_rgb(16_16_18/0.7)]"
          : "bg-chalk text-ink shadow-[0_18px_40px_-18px_rgb(0_0_0/0.9)]",
        className,
      )}
    >
      <img src={icon} alt="" width={44} height={44} className="size-11" />
      <span className="flex flex-col text-left leading-tight">
        <span className="text-[17px] font-semibold tracking-[-0.01em]">Download Juice</span>
        <span className={cx("text-[13px]", tone === "ink" ? "text-chalk/60" : "text-ink/60")}>
          Free · Version {VERSION}
        </span>
      </span>
    </a>
  );
}
