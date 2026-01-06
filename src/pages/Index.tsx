import { Layout } from "@/components/layout";
import {
  HeroSection,
  ValueProposition,
  HowItWorks,
  WhoItsFor,
  FinalCTA,
} from "@/components/home";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <ValueProposition />
      <HowItWorks />
      <WhoItsFor />
      <FinalCTA />
    </Layout>
  );
};

export default Index;
