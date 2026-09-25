import { NextStudio } from "next-sanity/studio";
import { isSanityConfigured } from "@/sanity/env";
import config from "@/sanity.config";

export const dynamic = "force-static";
export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <main className="mx-auto max-w-[640px] px-6 py-24">
        <p className="font-mono text-[12px] text-ash">Админка</p>
        <h1 className="mt-4 text-[32px] leading-[1.2] tracking-[-0.02em] text-ink">Sanity ещё не подключён</h1>
        <p className="mt-4 text-[16px] leading-[1.6] text-driftwood">
          Добавьте переменные <code className="font-mono text-[14px] text-ink">NEXT_PUBLIC_SANITY_PROJECT_ID</code> и{" "}
          <code className="font-mono text-[14px] text-ink">NEXT_PUBLIC_SANITY_DATASET</code> в настройках проекта на
          Vercel и пересоберите сайт. Инструкция — в README.
        </p>
      </main>
    );
  }
  return <NextStudio config={config} />;
}
