import Link from "next/link";
import { site } from "@/lib/site";

// Gold "JS" mark + name (placeholder until the new logo is picked)
export function BrandMark({ href = "/" }: { href?: string | null }) {
  const content = (
    <span className="inline-flex items-center gap-2.5 text-lg font-semibold tracking-tight">
      <span className="flex h-7 w-7 items-center justify-center rounded-[7px] bg-gold text-[13px] font-bold text-bg">
        JS
      </span>
      {site.name}
    </span>
  );

  if (!href) return content;
  return (
    <Link href={href} aria-label={`${site.name} home`}>
      {content}
    </Link>
  );
}
