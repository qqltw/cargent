import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProductShot from "@/components/ProductShot";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero shot={<ProductShot />} />
      </main>
    </>
  );
}
