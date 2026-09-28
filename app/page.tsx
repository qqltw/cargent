import CtaBanner from "@/components/CtaBanner";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Integrations from "@/components/Integrations";
import PhotoBand from "@/components/PhotoBand";
import Platform from "@/components/Platform";
import Problem from "@/components/Problem";
import Process from "@/components/Process";
import Products from "@/components/Products";
import ProductShot from "@/components/ProductShot";
import Team from "@/components/Team";
import Vision from "@/components/Vision";
import Why from "@/components/Why";
import { getPartners } from "@/lib/content";

export const revalidate = 60;

export default async function Home() {
  const partners = await getPartners();

  return (
    <>
      <Header />
      <main>
        <Hero shot={<ProductShot />} />
        <Problem />
        <Platform />
        <Products />
        <Integrations partners={partners} />
        <PhotoBand />
        <Why />
        <Team />
        <Process />
        <Faq />
        <Vision />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
