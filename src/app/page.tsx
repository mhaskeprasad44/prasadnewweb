import { Navbar } from "@/components/Navbar";
import { ResumeWebsite } from "@/components/ResumeWebsite";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#e4e4e0] text-[#0c0c0c]">
      <Navbar />
      <main>
        <ResumeWebsite />
      </main>
    </div>
  );
}
