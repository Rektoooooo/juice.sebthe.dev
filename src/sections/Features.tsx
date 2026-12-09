import {
  AppWindow,
  Bell,
  BatteryCharging,
  ChartColumn,
  Feather,
  HeartPulse,
  Leaf,
  SunMoon,
  Cable,
  type LucideIcon,
} from "lucide-react";
import { Container } from "../components/layout";

const FEATURES: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: BatteryCharging,
    title: "Battery and time left",
    body: "The percentage, and how long it lasts: macOS's own estimate, and one at your current usage.",
  },
  {
    icon: Cable,
    title: "Power flow",
    body: "See the adapter feed your Mac and battery, in watts.",
  },
  {
    icon: AppWindow,
    title: "Energy per app",
    body: "Real watts measured by macOS. Helper processes roll up into their app. See Now or Since Unplugged.",
  },
  {
    icon: ChartColumn,
    title: "Battery level chart",
    body: "The last hour or 24 hours, with charging shaded green, like System Settings.",
  },
  {
    icon: Leaf,
    title: "Energy Mode",
    body: "Switch between Automatic, Low Power and High Power. It asks for your password once.",
  },
  {
    icon: HeartPulse,
    title: "Battery health",
    body: "Maximum capacity and cycle count at a glance, with details one click away.",
  },
  {
    icon: Bell,
    title: "Notifications",
    body: "Get told when it's charged to your limit, when it runs low, or when an app is draining it.",
  },
  {
    icon: SunMoon,
    title: "Light and dark",
    body: "A Liquid Glass panel that follows your appearance.",
  },
  {
    icon: Feather,
    title: "Light on power",
    body: "Juice uses about 0.006 W itself.",
  },
];

export function Features() {
  return (
    <section id="features" className="border-b border-white/6 py-20 md:py-28">
      <Container>
        <h2 className="max-w-2xl text-3xl font-semibold tracking-[-0.02em] md:text-5xl">
          Everything the battery knows, in one panel.
        </h2>
        <ul className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-white/6 bg-white/6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, body }) => (
            <li key={title} className="bg-background p-6 md:p-8">
              <span className="flex size-10 items-center justify-center rounded-xl bg-brand/12 text-brand">
                <Icon aria-hidden className="size-5" strokeWidth={1.75} />
              </span>
              <h3 className="mt-5 text-lg font-medium">{title}</h3>
              <p className="mt-2 text-[15px] leading-6 text-muted-foreground">{body}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
