import { Apply } from "./components/apply";
import {
  Footer,
  Format,
  Hero,
  NextEvent,
  Schedule,
  Sponsors,
  Venue,
  Who,
} from "./components/sections";

const VERTICAL = "realestate";

export default function Page() {
  return (
    <>
      <Hero vertical={VERTICAL} />
      <NextEvent vertical={VERTICAL} />
      <Schedule />
      <Format vertical={VERTICAL} />
      <Who />
      <Sponsors />
      <Venue />
      <Apply />
      <Footer />

      <a href="#apply" className="mobile-cta">
        <span className="mobile-cta-label">Next · Real Estate · May 14</span>
        <span className="mobile-cta-btn">Apply →</span>
      </a>
    </>
  );
}
