import { Hero } from "../sections/Hero";
import { Manifesto } from "../sections/Manifesto";
import { Services } from "../sections/Services";
import { Process } from "../sections/Process";
import { ClientsTeaser } from "../sections/ClientsTeaser";
import { Launch } from "../sections/Launch";
import { Contact } from "../sections/Contact";
import { SheetRail } from "../components/SheetRail";
import { useStickyStack } from "../hooks/useStickyStack";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function Home() {
  useDocumentTitle("EngineeriT — Data & Software Engineering");
  useStickyStack();

  return (
    <>
      <main id="main" tabIndex={-1}>
        <Hero />
        <Manifesto />
        <Services />
        <Process />
        <ClientsTeaser />
        <Launch />
        <Contact />
      </main>
      <SheetRail />
    </>
  );
}
