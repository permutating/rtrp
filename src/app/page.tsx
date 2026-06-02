import SiteHeader from '@/components/layout/SiteHeader';
import SiteFooter from '@/components/layout/SiteFooter';
import ExecutiveSummary from '@/components/sections/ExecutiveSummary';
import ProblemOverview from '@/components/sections/ProblemOverview';
import PaperReproduction from '@/components/sections/PaperReproduction';
import ArchitectureExplorer from '@/components/sections/ArchitectureExplorer';
import RootCauseInvestigation from '@/components/sections/RootCauseInvestigation';
import MethodComparison from '@/components/sections/MethodComparison';
import ResultsDashboard from '@/components/sections/ResultsDashboard';
import EngineeringChallenges from '@/components/sections/EngineeringChallenges';
import DemoSimulator from '@/components/sections/DemoSimulator';
import SDLCTimeline from '@/components/sections/SDLCTimeline';
import TechnicalDetails from '@/components/sections/TechnicalDetails';
import TeamSection from '@/components/sections/TeamSection';

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <ExecutiveSummary />
        <ProblemOverview />
        <PaperReproduction />
        <ArchitectureExplorer />
        <RootCauseInvestigation />
        <MethodComparison />
        <ResultsDashboard />
        <EngineeringChallenges />
        <DemoSimulator />
        <SDLCTimeline />
        <TechnicalDetails />
        <TeamSection />
      </main>
      <SiteFooter />
    </>
  );
}
