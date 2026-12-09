import { MenuBar } from "./components/MenuBar";
import { Apps } from "./sections/Apps";
import { Chart } from "./sections/Chart";
import { Closing } from "./sections/Closing";
import { Flow } from "./sections/Flow";
import { Hero } from "./sections/Hero";
import { Icon } from "./sections/Icon";
import { Rest } from "./sections/Rest";

export default function App() {
  return (
    <>
      <MenuBar />
      <main>
        <Hero />
        <Icon />
        <Flow />
        <Apps />
        <Chart />
        <Rest />
        <Closing />
      </main>
    </>
  );
}
