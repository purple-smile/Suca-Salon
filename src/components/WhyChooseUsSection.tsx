import { ArrowUpRight } from 'lucide-react';
import { WHY_CHOOSE_US, buildWhatsAppUrl } from '../data/business';

export function WhyChooseUsSection() {
  const whatsappHref = buildWhatsAppUrl();

  return (
    <section
      aria-labelledby="why-choose-heading"
      className="bg-[#171717] text-white py-20 sm:py-28 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Lead */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="flex items-center gap-4 mb-5">
              <span className="h-px w-8 bg-[#C5A46D]" aria-hidden="true" />
              <p className="text-xs tracking-[0.16em] uppercase text-[#DEC394] font-normal">
                Why Choose Suca Exclusive
              </p>
            </div>

            <h2
              id="why-choose-heading"
              className="font-editorial text-3xl sm:text-4xl lg:text-[3.25rem] font-medium leading-[1.1] text-white"
            >
              Experience the Suca Difference.
            </h2>

            <p className="mt-6 text-[15px] sm:text-base leading-[1.8] text-white/75 font-light max-w-md tracking-[0.01em]">
              Thoughtful service is never rushed. Every detail of our salon and
              laundry studio is arranged around quality, hygiene, comfort, and
              respect for your time.
            </p>

            <div className="mt-9">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-xs font-medium tracking-[0.16em] uppercase text-[#DEC394] pb-1.5 border-b border-[#C5A46D]/70 hover:text-white hover:border-white transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A46D]"
              >
                <span>Make an Enquiry</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Numbered Editorial List */}
          <div className="lg:col-span-7 border-t border-white/12">
            {WHY_CHOOSE_US.map((item) => (
              <div
                key={item.number}
                className="group py-7 sm:py-9 border-b border-white/12 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline transition-colors duration-200 hover:border-[#C5A46D]/50"
              >
                <span className="sm:col-span-2 font-editorial text-2xl sm:text-3xl text-[#C5A46D] tabular-nums">
                  {item.number}
                </span>
                <div className="sm:col-span-10">
                  <h3 className="font-editorial text-2xl sm:text-[1.75rem] font-medium text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-[15px] leading-[1.75] text-white/70 font-light tracking-[0.01em] max-w-xl">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
