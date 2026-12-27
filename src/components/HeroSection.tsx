import { ArrowRight, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, IMAGES, buildWhatsAppUrl } from '../data/business';
import { EditorialImage } from './EditorialImage';

export function HeroSection() {
  const whatsappHref = buildWhatsAppUrl();

  return (
    <section
      id="home"
      className="relative min-h-[92vh] lg:min-h-[96vh] w-full flex flex-col justify-end bg-[#171717] overflow-hidden"
    >
      {/* Full-bleed Architectural Salon Photography */}
      <div className="absolute inset-0">
        <EditorialImage
          src={IMAGES.heroSalon}
          alt="Suca Exclusive modern unisex hair salon interior with arched gold mirrors and styling chairs"
          priority
          containerClassName="w-full h-full"
          className="object-center scale-[1.01]"
        />
        {/* Measured multi-stop scrim for crisp WCAG AA legibility across all screen widths */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#171717]/88 via-[#171717]/62 to-[#171717]/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#171717]/90 via-transparent to-[#171717]/45"
        />
      </div>

      {/* Hero Editorial Content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 pt-28 pb-12 sm:pb-16 lg:pb-20">
        <div className="max-w-3xl">
          <div className="flex items-center gap-4 mb-6 animate-fade-up">
            <span className="h-px w-10 bg-[#C5A46D]" aria-hidden="true" />
            <p className="text-xs sm:text-sm tracking-[0.14em] text-[#DEC394] font-normal">
              Asaba · Unisex Salon &amp; Laundry Services
            </p>
          </div>

          <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-medium leading-[1.06] tracking-[0.02em] text-white animate-fade-up">
            LOOK GOOD.
            <br />
            FEEL FRESH.
            <br />
            <span className="text-[#DEC394]">LIVE CONFIDENTLY.</span>
          </h1>

          <p className="mt-6 sm:mt-7 max-w-xl text-base sm:text-lg leading-relaxed text-white/85 font-light tracking-[0.01em] animate-fade-up-delay-1">
            Your beauty and laundry needs deserve exceptional care. Experience
            professional salon services and convenient laundry solutions at Suca
            Exclusive.
          </p>

          <div className="mt-9 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 animate-fade-up-delay-2">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-xs font-medium tracking-[0.16em] uppercase bg-[#C5A46D] text-[#171717] hover:bg-[#DEC394] transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D]"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Book an Appointment</span>
            </a>

            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-xs font-medium tracking-[0.16em] uppercase border border-white/40 text-white hover:border-[#C5A46D] hover:text-[#DEC394] transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Quiet Editorial Location Anchor */}
        <div className="mt-14 sm:mt-16 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs sm:text-sm text-white/75">
          <span>{BUSINESS_INFO.address}</span>
          <a
            href={BUSINESS_INFO.phoneHref}
            className="text-white/90 hover:text-[#DEC394] transition-colors whitespace-nowrap"
          >
            Direct Line: {BUSINESS_INFO.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
