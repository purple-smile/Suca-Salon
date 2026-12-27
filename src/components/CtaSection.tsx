import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/business';

export function CtaSection() {
  const whatsappHref = buildWhatsAppUrl();

  return (
    <section
      aria-labelledby="cta-heading"
      className="bg-[#171717] text-white py-20 sm:py-28 px-5 sm:px-8"
    >
      <div className="max-w-5xl mx-auto border border-[#C5A46D]/35 px-6 sm:px-14 py-16 sm:py-20 text-center">
        <div className="flex items-center justify-center gap-4 mb-6">
          <span className="h-px w-8 bg-[#C5A46D]" aria-hidden="true" />
          <p className="text-xs tracking-[0.18em] uppercase text-[#DEC394]">
            Suca Exclusive · Asaba
          </p>
          <span className="h-px w-8 bg-[#C5A46D]" aria-hidden="true" />
        </div>

        <h2
          id="cta-heading"
          className="font-editorial text-4xl sm:text-5xl lg:text-[3.5rem] font-medium leading-[1.08] text-white"
        >
          Ready for Your Next Refresh?
        </h2>

        <p className="mt-5 max-w-xl mx-auto text-base sm:text-lg leading-relaxed text-white/80 font-light tracking-[0.01em]">
          Let us take care of the details while you enjoy looking and feeling
          your best.
        </p>

        <div className="mt-10 flex justify-center">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-9 py-4 text-xs font-medium tracking-[0.18em] uppercase bg-[#C5A46D] text-[#171717] hover:bg-[#DEC394] transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D]"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Get in Touch</span>
          </a>
        </div>
      </div>
    </section>
  );
}
