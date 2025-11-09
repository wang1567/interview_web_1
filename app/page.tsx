import { Header } from "@/app/components/layout/Header";
import { Sidebar } from "@/app/components/layout/Sidebar";
import { ECGDataSimulator } from "@/app/components/modules/ECGDataSimulator";
import { HealthNLPAnalyzer } from "@/app/components/modules/HealthNLPAnalyzer";
import { GrowthVectorChart } from "@/app/components/modules/GrowthVectorChart";
import { TalentMatchMatrix } from "@/app/components/modules/TalentMatchMatrix";

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 bg-slate-950/80 px-6 py-10">
          <div className="mx-auto flex max-w-5xl flex-col gap-8">
            <ECGDataSimulator />
            <HealthNLPAnalyzer />
            <GrowthVectorChart />
            <TalentMatchMatrix />
          </div>
        </main>
      </div>
    </div>
  );
}
