import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import ProductShot from "@/components/ProductShot";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero shot={<ProductShot />} />
        <Problem />
      </main>
    </>
  );
}
