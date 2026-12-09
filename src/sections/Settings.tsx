import general from "../assets/settings-general.png";
import notifications from "../assets/settings-notifications.png";
import { Container } from "../components/layout";

export function Settings() {
  return (
    <section className="border-b border-white/6 py-20 md:py-28">
      <Container>
        <h2 className="max-w-2xl text-3xl font-semibold tracking-[-0.02em] md:text-5xl">Quiet until it matters.</h2>
        <p className="mt-5 max-w-xl text-lg leading-7 text-muted-foreground">
          Pick the charge limit that suits you, the level you want a warning at, and how much power an app can draw
          before Juice mentions it.
        </p>
        <div className="mt-12 grid items-start gap-8 md:grid-cols-2">
          <img
            src={general}
            alt="Juice settings, General: open at login, show time remaining next to the battery icon."
            width={960}
            height={890}
            className="h-auto w-full drop-shadow-[0_24px_48px_rgba(0,0,0,0.6)]"
          />
          <img
            src={notifications}
            alt="Juice settings, Notifications: charged, low battery and an app draining the battery."
            width={960}
            height={1018}
            className="h-auto w-full drop-shadow-[0_24px_48px_rgba(0,0,0,0.6)]"
          />
        </div>
      </Container>
    </section>
  );
}
