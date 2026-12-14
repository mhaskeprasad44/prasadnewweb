import { Navbar } from "@/components/Navbar";
import { CoverHeroSheet } from "@/components/CoverHeroSheet";
import { CapabilitiesSheet } from "@/components/CapabilitiesSheet";
import { PhilosophyAndProcessSheets } from "@/components/PhilosophyAndProcessSheets";
import { ImpactAndWorkSheets } from "@/components/ImpactAndWorkSheets";
import {
  ColophonFooter,
  CredentialsAndFaqSheets,
} from "@/components/CredentialsFaqColophon";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#e4e4e0] text-[#0c0c0c]">
      <Navbar />
      <main className="mr-board">
        <CoverHeroSheet />
        <CapabilitiesSheet />
        <PhilosophyAndProcessSheets />
        <ImpactAndWorkSheets />
        <CredentialsAndFaqSheets />
      </main>
      <ColophonFooter />
    </div>
  );
}
