import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

// JewelSphy logo: monogram crop from the real logo + name
export function BrandMark({ href = "/" }: { href?: string | null }) {
  const content = (
    <span className="inline-flex items-center gap-3">
      <span className="relative h-10 w-10 overflow-hidden rounded-full ring-1 ring-gold/40">
        <Image
          src="/brand/logo.png"
          alt=""
          width={112}
          height={112}
          priority
          className="h-full w-full scale-[1.35] object-cover object-[center_12%]"
        />
      </span>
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
