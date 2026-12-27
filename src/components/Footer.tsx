import { useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS, buildWhatsAppUrl } from '../data/business';

const SOCIAL_PLACEHOLDERS = ['Instagram', 'Facebook', 'TikTok'] as const;

export function Footer() {
  const [socialNote, setSocialNote] = useState<string | null>(null);
  const currentYear = new Date().getFullYear();
  const whatsappHref = buildWhatsAppUrl();

  return (
    <footer className="bg-[#171717] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-10">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <a
              href="#home"
              className="font-editorial text-2xl sm:text-3xl font-medium tracking-[0.16em] text-white"
            >
              {BUSINESS_INFO.brandWordmark}
            </a>
            <p className="mt-2 text-xs tracking-[0.14em] uppercase text-[#DEC394]">
              Unisex Salon &amp; Laundry Services
            </p>
            <p className="mt-5 text-sm leading-[1.8] text-white/70 max-w-sm font-light">
              A modern beauty and laundry destination in Asaba dedicated to
              cleanliness, comfort, professionalism, and attentive everyday care.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-medium tracking-[0.16em] uppercase text-[#DEC394]">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/75 hover:text-[#DEC394] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social Placeholders */}
          <div className="md:col-span-4 space-y-6">
            <div>
              <h3 className="text-xs font-medium tracking-[0.16em] uppercase text-[#DEC394]">
                Contact
              </h3>
              <address className="not-italic mt-5 space-y-3 text-sm text-white/75">
                <p className="leading-relaxed">{BUSINESS_INFO.address}</p>
                <p>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex items-center gap-2 text-white hover:text-[#DEC394] transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
                    <span>{BUSINESS_INFO.phoneDisplay}</span>
                  </a>
                </p>
                <p>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-white hover:text-[#DEC394] transition-colors"
                  >
                    <MessageCircle
                      className="w-4 h-4 text-[#C5A46D]"
                      aria-hidden="true"
                    />
                    <span>Message on WhatsApp</span>
                  </a>
                </p>
              </address>
            </div>

            {/* Social Media Placeholders */}
            <div className="pt-4 border-t border-white/10">
              <p className="text-xs tracking-[0.14em] uppercase text-white/55">
                Social Channels (Placeholder)
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-5">
                {SOCIAL_PLACEHOLDERS.map((platform) => (
                  <button
                    key={platform}
                    type="button"
                    onClick={() =>
                      setSocialNote(
                        `${platform} link placeholder — ready to connect Suca Exclusive's official account.`
                      )
                    }
                    className="text-xs tracking-[0.1em] uppercase text-white/75 hover:text-[#DEC394] transition-colors cursor-pointer"
                  >
                    {platform}
                  </button>
                ))}
              </div>
              {socialNote && (
                <p
                  role="status"
                  aria-live="polite"
                  className="mt-2.5 text-xs text-[#DEC394]/90"
                >
                  {socialNote}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 pt-7 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p>
            &copy; {currentYear} Suca Exclusive Unisex Salon &amp; Laundry Services.
            All rights reserved.
          </p>
          <p>331 Nnebisi Road, Umuagu, Asaba, Delta State</p>
        </div>
      </div>
    </footer>
  );
}
