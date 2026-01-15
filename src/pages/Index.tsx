import { Layout } from "@/components/layout";
import {
  MarketplaceHero,
  BentoMarketplace,
  HowItWorks,
  FinalCTA,
} from "@/components/home";

const Index = () => {
  return (
    <Layout>
      <MarketplaceHero />
      <BentoMarketplace />
      <HowItWorks />
      <FinalCTA />
    </Layout>
  );
};

export default Index;
