// Временный wordmark — заменить на SVG из брендбука (public/brand/logo.svg)
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
        <rect x="1" y="6" width="20" height="15" rx="1.5" fill="currentColor" />
        <rect x="5" y="1" width="12" height="4" rx="1" fill="var(--color-rust)" />
        <path d="M6 10v7M11 10v7M16 10v7" stroke="var(--color-anchor)" strokeWidth="1.6" />
      </svg>
      <span className="text-[19px] font-semibold tracking-[-0.03em]">Каргент</span>
    </span>
  );
}
