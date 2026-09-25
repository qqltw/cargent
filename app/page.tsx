import Cases from "@/components/Cases";
import CtaBanner from "@/components/CtaBanner";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Integrations from "@/components/Integrations";
import Problem from "@/components/Problem";
import Process from "@/components/Process";
import Products from "@/components/Products";
import ProductShot from "@/components/ProductShot";
import Vision from "@/components/Vision";
import Why from "@/components/Why";
import { getCases, getClientLogos, getIntegrations, getPartners } from "@/lib/content";

export const revalidate = 60;

export default async function Home() {
  const [cases, logos, partners, integrations] = await Promise.all([
    getCases(),
    getClientLogos(),
    getPartners(),
    getIntegrations(),
  ]);

  return (
    <>
      <Header />
      <main>
        <Hero shot={<ProductShot />} />
        <Problem />
        <Products />
        <Integrations partners={partners} integrations={integrations} />
        <Process />
        <Cases cases={cases} logos={logos} />
        <Why />
        <Faq />
        <Vision />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
