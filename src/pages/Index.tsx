import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Overview from "@/components/Overview";
import MissionVision from "@/components/MissionVision";
import Programs from "@/components/Programs";
import TargetAudience from "@/components/TargetAudience";
import LearningApproach from "@/components/LearningApproach";
import Partnership from "@/components/Partnership";
import FutureRoadmap from "@/components/FutureRoadmap";
import ManagementTeam from "@/components/ManagementTeam";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Overview />
      <MissionVision />
      <Programs />
      <TargetAudience />
      <LearningApproach />
      <Partnership />
      <FutureRoadmap />
      <ManagementTeam />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
