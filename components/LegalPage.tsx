import type { ReactNode } from "react";
import Footer from "./Footer";
import Header from "./Header";

// Страница юридического документа: заголовок, редакция, ссылка на PDF и текст.
// При печати и сохранении в PDF шапка, подвал и кнопки скрываются.
export default function LegalPage({
  title,
  edition,
  pdf,
  children,
}: {
  title: string;
  edition: string;
  pdf?: string;
  children: ReactNode;
}) {
  return (
    <>
      <div className="print:hidden">
        <Header />
      </div>
      <main className="px-4 pb-24 pt-[120px] md:px-6 md:pb-32 md:pt-[160px] print:p-0">
        <div className="mx-auto max-w-[1300px]">
          <p className="font-mono text-[12px] text-ash print:hidden">Документы</p>
          <h1 className="mt-5 max-w-[860px] text-[clamp(32px,4vw,48px)] font-normal leading-[1.12] tracking-[-0.025em] text-ink print:mt-0 print:text-[26px]">
            {title}
          </h1>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
            <p className="font-mono text-[12px] text-ash">Редакция от {edition}</p>
            {pdf && (
              <a
                href={pdf}
                download
                className="inline-flex items-center gap-2 rounded-[4px] bg-linen px-[1em] py-[0.55em] text-[14px] text-ink transition-colors hover:bg-stone/70 print:hidden"
              >
                Скачать PDF <span aria-hidden="true">↓</span>
              </a>
            )}
          </div>
          <div className="legal mt-12 max-w-[820px] print:mt-6">{children}</div>
        </div>
      </main>
      <div className="print:hidden">
        <Footer />
      </div>
    </>
  );
}

// Место, которое нужно заполнить перед публикацией
export function Fill({ children }: { children: ReactNode }) {
  return <mark className="rounded-[2px] bg-ember/15 px-1 text-ink">[{children}]</mark>;
}
