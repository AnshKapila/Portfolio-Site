import { Hero } from '../components/Hero';
import { LogosSection } from '../components/LogosSection';
import { WorkSection } from '../components/WorkSection';
import { WhoWeHelpSection } from '../components/WhoWeHelpSection';
import { ServicesSection } from '../components/ServicesSection';
import { DreamShipSection } from '../components/DreamShipSection';
import { FaqSection } from '../components/FaqSection';
import { FounderSection } from '../components/FounderSection';
import { WebsiteAuditTeaser } from '../components/WebsiteAuditTeaser';

export function HomePage({ setIsHeroBright }) {
    return (<>
      <Hero onBrightnessChange={setIsHeroBright}/>
      <LogosSection />
      <WorkSection />
      <WhoWeHelpSection />
      <ServicesSection />
      <WebsiteAuditTeaser />
      <FounderSection />
      <DreamShipSection />
      <FaqSection />
    </>);
}
