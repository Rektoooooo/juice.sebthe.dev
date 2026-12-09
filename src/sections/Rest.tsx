import { Reveal } from "../components/Reveal";
import notifications from "../assets/settings-notifications.png";

const ITEMS = [
  {
    term: "Time left",
    lead: "1:54 remaining. 2:03 until full.",
    body: "macOS's own estimate under the percentage, plus how long you'd get at current usage.",
  },
  {
    term: "Energy Mode",
    lead: "Automatic, Low Power, High Power.",
    body: "Switched from the panel. The first change asks for your password, once; after that it's a click.",
  },
  {
    term: "Battery health",
    lead: "Maximum capacity and cycle count.",
    body: "Two numbers, plainly. The cycle count is a count, not a countdown.",
  },
  {
    term: "Notifications",
    lead: "Three, and you set the thresholds.",
    body: "Charged to your limit, so you can unplug. Battery low. One app draining the battery.",
  },
] as const;

/** Everything else the panel does, set as a list rather than given a stage each. */
export function Rest() {
  return (
    <section className="bg-paper-deep py-24 md:py-36">
      <div className="wrap grid items-start gap-x-20 gap-y-16 lg:grid-cols-[1fr_minmax(0,440px)]">
        <Reveal>
          <h2 className="display text-[clamp(2.5rem,5.2vw,4.25rem)]">
            Also in <span className="text-ink/38">the panel.</span>
          </h2>
          <dl className="mt-12 border-t border-ink/20">
            {ITEMS.map((item) => (
              <div
                key={item.term}
                className="grid gap-x-8 gap-y-2 border-b border-ink/20 py-7 sm:grid-cols-[9.5rem_1fr]"
              >
                <dt className="note pt-1.5 text-ink-soft">{item.term}</dt>
                <dd>
                  <p className="text-[22px] leading-[1.2] font-semibold tracking-[-0.02em] md:text-[26px]">
                    {item.lead}
                  </p>
                  <p className="mt-2 max-w-[32rem] text-[17px] leading-[1.5] text-ink-soft">{item.body}</p>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal className="lg:sticky lg:top-20" delay={80}>
          <figure>
            <img
              src={notifications}
              alt="Juice Settings, Notifications: Charged at 80 %, Low battery at 20 %, and App draining the battery above 10 W, each with its own switch."
              width={960}
              height={1018}
              loading="lazy"
              className="h-auto w-full"
            />
            <figcaption className="note mt-2 text-center text-ink-soft">Settings › Notifications</figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
