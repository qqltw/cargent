import Cases from "@/components/Cases";
import Contact from "@/components/Contact";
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

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero shot={<ProductShot />} />
        <Problem />
        <Products />
        <Integrations />
        <Process />
        <Cases />
        <Why />
        <Faq />
        <Vision />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
