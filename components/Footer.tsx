import Image from "next/image";
import { Instagram, Linkedin, Facebook, Twitter } from "lucide-react";
import { NAV_LINKS, SITE, whatsappLink } from "@/lib/constants";

const SOCIALS = [
  { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
  { icon: Twitter, href: "https://twitter.com", label: "Twitter / X" },
];

export default function Footer() {
  return (
    <footer
      className="relative border-t border-hairline pt-20 pb-10"
      style={{ background: 'linear-gradient(180deg, #0F0D0B 0%, #0C0B09 100%)' }}
    >
      <div className="container-px mx-auto max-w-7xl">
        <div className="grid md:grid-cols-[1.4fr_1fr_1fr] gap-12">
          <div>
            <div className="flex items-center gap-2.5">
              <Image
                src="/logo-mark.png"
                alt="Prism Digital"
                width={34}
                height={34}
                className="h-8 w-8 object-contain"
              />
              <p className="font-display text-xl tracking-tight text-white">
                <span className="font-extrabold">PRISM</span>
                <span className="font-light">DIGITAL</span>
              </p>
            </div>
            <p className="mt-4 text-white/45 text-sm max-w-xs leading-relaxed font-light">
              {SITE.tagline}
            </p>
            <div className="mt-6 flex gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full hairline text-white/55 hover:text-white hover:border-white/30 transition-colors"
                >
                  <s.icon size={15} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow">Quick Links</p>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-white/50 hover:text-white transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow">Contact</p>
            <ul className="mt-5 space-y-3 text-sm text-white/50">
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {SITE.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {SITE.email}
                </a>
              </li>
              <li>{SITE.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 h-px w-full bg-spectrum-gradient opacity-20" />

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/35">
          <p>
            &copy; {new Date().getFullYear()} Prism Digital. All rights
            reserved.
          </p>
          <p>Designed &amp; built with care in India.</p>
        </div>
      </div>
    </footer>
  );
}
