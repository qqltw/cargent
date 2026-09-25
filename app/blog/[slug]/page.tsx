import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortableText, type PortableTextComponents } from "next-sanity";
import CtaBanner from "@/components/CtaBanner";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { getPost, getPosts } from "@/lib/content";
import { formatDate } from "@/lib/format";

export const revalidate = 60;

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Статья не найдена — Cargent" };
  return { title: `${post.title} — Cargent`, description: post.excerpt };
}

type BodyImage = { asset?: { url: string; width: number; height: number }; alt?: string; caption?: string };

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className="mt-5 text-[18px] leading-[1.65] text-ink/90">{children}</p>,
    h2: ({ children }) => (
      <h2 className="mt-12 text-[clamp(24px,2.4vw,30px)] leading-[1.25] tracking-[-0.015em] text-ink">{children}</h2>
    ),
    h3: ({ children }) => <h3 className="mt-10 text-[22px] leading-[1.3] tracking-[-0.005em] text-ink">{children}</h3>,
    blockquote: ({ children }) => (
      <blockquote className="mt-8 border-l-2 border-ember pl-5 text-[20px] leading-[1.5] text-ink">{children}</blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className="mt-5 list-disc space-y-2 pl-6 text-[18px] leading-[1.6] text-ink/90">{children}</ul>,
    number: ({ children }) => <ol className="mt-5 list-decimal space-y-2 pl-6 text-[18px] leading-[1.6] text-ink/90">{children}</ol>,
  },
  marks: {
    link: ({ children, value }) => (
      <a href={value?.href} className="text-ember underline-offset-4 hover:underline" target="_blank" rel="noreferrer">
        {children}
      </a>
    ),
  },
  types: {
    image: ({ value }: { value: BodyImage }) =>
      value.asset?.url ? (
        <figure className="mt-10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${value.asset.url}?w=1400&auto=format`}
            alt={value.alt ?? ""}
            width={value.asset.width}
            height={value.asset.height}
            className="h-auto w-full rounded-[4px]"
          />
          {value.caption && <figcaption className="mt-3 font-mono text-[12px] text-ash">{value.caption}</figcaption>}
        </figure>
      ) : null,
  },
};

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  return (
    <>
      <Header />
      <main className="px-4 pb-24 pt-[120px] md:px-6 md:pb-32 md:pt-[160px]">
        <article className="mx-auto max-w-[760px]">
          <Link href="/blog" className="font-mono text-[12px] text-ash hover:text-ink">
            ← Блог
          </Link>
          <h1 className="mt-6 text-[clamp(32px,4vw,48px)] font-normal leading-[1.12] tracking-[-0.025em] text-ink">
            {post.title}
          </h1>
          {post.publishedAt && <p className="mt-4 font-mono text-[12px] text-ash">{formatDate(post.publishedAt)}</p>}
          {post.cover?.src && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={`${post.cover.src}?w=1600&auto=format`}
              alt={post.cover.alt ?? ""}
              className="mt-10 h-auto w-full rounded-[4px]"
            />
          )}
          <div className="mt-6">
            <PortableText value={post.body ?? []} components={components} />
          </div>
        </article>
      </main>
      <CtaBanner />
      <Footer />
    </>
  );
}
