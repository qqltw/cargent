import type { Metadata } from "next";
import Link from "next/link";
import CtaBanner from "@/components/CtaBanner";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { getPosts } from "@/lib/content";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Блог — Cargent",
  description: "Статьи о грузоперевозках, работе логистов и AI-агентах.",
};

export const revalidate = 60;

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <>
      <Header />
      <main className="px-4 pb-24 pt-[120px] md:px-6 md:pb-32 md:pt-[160px]">
        <div className="mx-auto max-w-[1300px]">
          <p className="font-mono text-[12px] text-ash">Блог</p>
          <h1 className="mt-5 max-w-[820px] text-[clamp(36px,4.6vw,56px)] font-normal leading-[1.1] tracking-[-0.025em] text-ink">
            Статьи о логистике и AI-агентах
          </h1>

          {posts.length === 0 ? (
            <p className="mt-6 max-w-[600px] text-[18px] leading-[1.5] text-driftwood">
              Первые материалы готовим — скоро здесь.
            </p>
          ) : (
            <ul className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`} className="group block">
                    <div className="aspect-[16/10] overflow-hidden rounded-[4px] bg-bone">
                      {p.cover?.src && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={`${p.cover.src}?w=900&auto=format`}
                          alt={p.cover.alt ?? ""}
                          className="h-full w-full object-cover transition-transform duration-500 ease-out-expo group-hover:scale-[1.02]"
                        />
                      )}
                    </div>
                    {p.publishedAt && (
                      <p className="mt-5 font-mono text-[12px] text-ash">{formatDate(p.publishedAt)}</p>
                    )}
                    <h2 className="mt-2 text-[22px] leading-[1.3] tracking-[-0.005em] text-ink group-hover:underline group-hover:underline-offset-4">
                      {p.title}
                    </h2>
                    {p.excerpt && <p className="mt-2 text-[15px] leading-[1.5] text-driftwood">{p.excerpt}</p>}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
      <CtaBanner />
      <Footer />
    </>
  );
}
