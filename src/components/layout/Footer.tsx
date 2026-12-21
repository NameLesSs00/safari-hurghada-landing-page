import Image from "next/image";
import { siteConfig } from "@/lib/site";
import { generalWhatsappUrl } from "@/lib/whatsapp";
import { MailIcon, MapPinIcon, PhoneIcon, SocialSvg, WhatsAppIcon } from "@/components/ui/Icons";

export function Footer() {
  return (
    <footer className="border-t border-ocean-900/15 bg-gradient-to-b from-ocean-900 to-ocean-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <a href="#top" className="inline-flex items-center">
              <Image
                src="/brand/logo-white.png"
                alt={siteConfig.name}
                width={190}
                height={64}
                className="h-13 w-auto object-contain"
              />
            </a>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ocean-100/85">
              #1 Rated Tour Operator in Hurghada. Book VIP desert safaris, quad biking,
              horseback riding, Red Sea snorkeling, diving, and Luxor &amp; Cairo
              excursions with free Hurghada hotel pick-up.
            </p>
            <div className="mt-5 flex flex-col gap-2.5 text-sm text-ocean-100/90">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
                <a
                  href={siteConfig.contact.phoneHref}
                  className="inline-flex items-center gap-2 transition hover:text-brand-400"
                >
                  <PhoneIcon className="h-4 w-4 text-brand-400" />
                  {siteConfig.contact.phoneDisplay}
                </a>
                <a
                  href={siteConfig.contact.secondaryPhoneHref}
                  className="inline-flex items-center gap-2 transition hover:text-brand-400"
                >
                  <PhoneIcon className="h-4 w-4 text-brand-400" />
                  {siteConfig.contact.secondaryPhoneDisplay}
                </a>
              </div>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="inline-flex w-fit items-center gap-2 transition hover:text-brand-400"
              >
                <MailIcon className="h-4 w-4 text-brand-400" />
                {siteConfig.contact.email}
              </a>
              <a
                href={siteConfig.contact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-start gap-2 text-ocean-100/80 transition hover:text-brand-400"
              >
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                <span>{siteConfig.contact.address}</span>
              </a>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-bold tracking-wider text-white uppercase">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-ocean-100/80 transition hover:text-brand-400"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={siteConfig.mainSite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ocean-100/80 transition hover:text-brand-400"
                >
                  Safari Hurghada Main Site
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold tracking-wider text-white uppercase">
              Follow Us
            </h2>
            <p className="mt-4 text-sm text-ocean-100/80">
              Follow our latest desert safaris, Red Sea boat trips, and guest reviews.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              {siteConfig.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow ${siteConfig.name} on ${social.name}`}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/8 text-white transition hover:border-brand-500 hover:bg-brand-500"
                >
                  <SocialSvg name={social.icon} className="h-5 w-5" />
                </a>
              ))}
              <a
                href={generalWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message Safari Hurghada on WhatsApp"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-whatsapp text-white shadow-sm transition hover:bg-whatsapp-hover"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-xs text-ocean-100/75 sm:flex-row">
          <p>© 2026 {siteConfig.name}. All rights reserved.</p>
          <p>
            Powered by{" "}
            <a
              href="https://tech-gear.net/en"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white underline decoration-white/30 underline-offset-4 transition hover:text-brand-400 hover:decoration-brand-400"
            >
              Tech Gear Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
