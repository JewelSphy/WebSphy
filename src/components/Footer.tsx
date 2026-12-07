import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";
import { navLinks, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="section-inner grid gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <div>
          <BrandMark />
          <p className="prose-muted mt-4 max-w-sm text-sm">{site.footerLine}</p>
          <p className="mono mt-4 text-xs uppercase tracking-widest text-gold">{site.cert}</p>
        </div>

        <div>
          <p className="eyebrow">Pages</p>
          <ul className="mt-4 space-y-2 text-sm text-ink-muted">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact" className="hover:text-white">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="eyebrow">Contact</p>
          <ul className="mt-4 space-y-2 text-sm text-ink-muted">
            <li>
              <a href={site.phoneHref} className="hover:text-white">
                {site.phone}
              </a>
            </li>
            <li>
              <a href={site.emailHref} className="hover:text-white">
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.github} target="_blank" rel="noreferrer" className="hover:text-white">
                GitHub
              </a>
            </li>
            <li>
              <a href={site.linkedin} target="_blank" rel="noreferrer" className="hover:text-white">
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="section-inner border-t border-line px-5 py-6 text-sm text-ink-dim md:px-8">
        © {new Date().getFullYear()} {site.fullName}
      </div>
    </footer>
  );
}
