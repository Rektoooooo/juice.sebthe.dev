import panel from "../assets/panel-dark.png";
import { DownloadButton } from "../components/Download";
import { REQUIREMENTS } from "../lib/product";

/**
 * The page opens the way the app does: the battery item in the menu bar is held down and the
 * real panel has dropped out of it. The words stay out of its way, on the left.
 */
export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-rule">
      <div className="wrap relative grid gap-x-10 lg:min-h-[840px] lg:grid-cols-[1fr_386px]">
        <div className="flex flex-col justify-center pt-16 pb-12 sm:pt-20 lg:py-24">
          <h1 className="display rise text-[clamp(3.25rem,9.6vw,7.75rem)]">
            The battery
            <br />
            icon,
            <br />
            <span className="text-ink/38">opened up.</span>
          </h1>
          <p className="lede rise mt-8 max-w-[33rem] [animation-delay:90ms]">
            Juice takes the place of Apple's battery item in your menu bar and draws it the same way, point for point.
            Click it, and you get what the icon never told you: how long is left, where every watt is going, and which
            apps are taking them.
          </p>
          <div className="rise mt-10 flex flex-col gap-4 [animation-delay:180ms] sm:flex-row sm:items-center sm:gap-6">
            <DownloadButton />
            <p className="note leading-5 text-ink-soft">
              {REQUIREMENTS.split(" · ").map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
          </div>
        </div>

        <div className="relative flex justify-center pb-14 lg:block lg:pb-0">
          <img
            src={panel}
            alt="The Juice panel, open under the menu bar: 80 %, charging on hold; a battery level chart for the last hour; a power flow from the adapter to the Mac; apps by watts; Energy Mode; battery health."
            width={772}
            height={1640}
            fetchPriority="high"
            className="panel-drop h-auto w-full max-w-[386px] lg:absolute lg:-top-[14px] lg:right-[-23px] lg:w-[386px] lg:max-w-none"
          />
        </div>
      </div>
    </section>
  );
}
