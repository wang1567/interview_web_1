import { Header } from "@/app/components/layout/Header";
import { Sidebar } from "@/app/components/layout/Sidebar";
import { ECGDataSimulator } from "@/app/components/modules/ECGDataSimulator";
import { HealthNLPAnalyzer } from "@/app/components/modules/HealthNLPAnalyzer";
import { GrowthVectorChart } from "@/app/components/modules/GrowthVectorChart";
import { TalentMatchMatrix } from "@/app/components/modules/TalentMatchMatrix";
import { RevealSection } from "@/app/components/ui/RevealSection";

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 bg-transparent px-6 py-10">
          <div className="mx-auto flex max-w-5xl flex-col gap-10">
            <RevealSection>
              <ECGDataSimulator />
            </RevealSection>
            <RevealSection delay={0.08}>
              <HealthNLPAnalyzer />
            </RevealSection>
            <RevealSection delay={0.12}>
              <GrowthVectorChart />
            </RevealSection>
            <RevealSection delay={0.16}>
              <TalentMatchMatrix />
            </RevealSection>
          </div>
        </main>
      </div>
    </div>
  );
}
