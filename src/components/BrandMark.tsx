import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

// JewelSphy circle mark (from the real logo) + name
export function BrandMark({ href = "/" }: { href?: string | null }) {
  const content = (
    <span className="inline-flex items-center gap-3">
      <Image src="/brand/logo-mark.png" alt="" width={44} height={44} priority className="h-11 w-11" />
      <span className="leading-tight">
        <span className="block text-lg font-semibold tracking-tight">{site.name}</span>
        <span className="mono hidden text-[10px] uppercase tracking-[0.2em] text-ink-dim sm:block">Web Solutions</span>
      </span>
    </span>
  );

  if (!href) return content;
  return (
    <Link href={href} aria-label={`${site.name} home`}>
      {content}
    </Link>
  );
}
