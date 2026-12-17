import {Ticker} from './components/Ticker';
import {Nav} from './sections/Nav';
import {Hero} from './sections/Hero';
import {ThooniToTrend} from './sections/ThooniToTrend';
import {LoomStory} from './sections/LoomStory';
import {Collection} from './sections/Collection';
import {BudgetTiers} from './sections/BudgetTiers';
import {FabricWall, SwatchRail} from './sections/FabricWall';
import {Craft} from './sections/Craft';
import {Testimonials} from './sections/Testimonials';
import {Visit} from './sections/Visit';
import {Footer} from './sections/Footer';
import {waLink} from './data/site';

export default function App() {
  return (
    <>
      <Ticker />
      <Nav />

      <main>
        <Hero />
        <ThooniToTrend />
        <LoomStory />
        <Collection />
        <BudgetTiers />
        <SwatchRail />
        <FabricWall />
        <Craft />
        <Testimonials />
        <Visit />
      </main>

      <Footer />

      <a
        className="wa-fab"
        href={waLink('Hi Vastraa, I would like to enquire about a saree.')}
        target="_blank"
        rel="noreferrer"
        aria-label="Enquire on WhatsApp"
      >
        <span aria-hidden="true">✆</span> WhatsApp
      </a>

      <div className="grain" aria-hidden="true" />
    </>
  );
}
