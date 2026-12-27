import { ArrowUpRight } from 'lucide-react';
import { IMAGES, buildWhatsAppUrl } from '../data/business';
import { EditorialImage } from './EditorialImage';

export function AboutSection() {
  const whatsappHref = buildWhatsAppUrl();

  return (
    <section id="about" className="bg-[#F7F3EC] text-[#171717] py-20 sm:py-28 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-4 mb-5">
              <span className="h-px w-8 bg-[#C5A46D]" aria-hidden="true" />
              <p className="text-xs tracking-[0.16em] uppercase text-[#777777] font-medium">
                About Suca Exclusive
              </p>
            </div>

            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[3.1rem] font-medium leading-[1.12] text-[#171717]">
              Where Beauty Meets Convenience.
            </h2>

            <div className="mt-7 space-y-5 text-[15px] sm:text-base leading-[1.8] text-[#4A4743] max-w-xl">
              <p>
                Located along Nnebisi Road in Umuagu, Asaba, Suca Exclusive Unisex
                Salon &amp; Laundry Services brings personal grooming and garment
                care together in one refined, welcoming destination.
              </p>
              <p>
                Whether you are visiting for polished hair styling, attentive
                unisex grooming, restorative hair care, or crisp laundry and
                garment finishing, our focus remains constant: cleanliness,
                comfort, and dependable quality tailored to your everyday life.
              </p>
            </div>

            {/* Clean Editorial Hairline Pillars */}
            <div className="mt-10 pt-8 border-t border-[#171717]/12 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h3 className="font-editorial text-xl font-medium text-[#171717]">
                  Unisex Hair Salon
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5E5A54]">
                  Thoughtful styling, haircuts, treatments, and ongoing hair care
                  for both men and women in a serene environment.
                </p>
              </div>
              <div>
                <h3 className="font-editorial text-xl font-medium text-[#171717]">
                  Dedicated Laundry Care
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5E5A54]">
                  Reliable washing, crisp ironing, and organized garment care
                  designed to keep your wardrobe fresh and ready.
                </p>
              </div>
            </div>

            <div className="mt-9">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] uppercase text-[#171717] pb-1.5 border-b border-[#C5A46D] hover:text-[#A6854E] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A46D]"
              >
                <span>Speak With Our Team</span>
                <ArrowUpRight className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Asymmetrical Editorial Photography Composition */}
          <div className="lg:col-span-6">
            <div className="relative pb-10 sm:pb-14">
              {/* Primary Portrait Salon Image */}
              <div className="w-[88%] sm:w-[82%] ml-auto">
                <EditorialImage
                  src={IMAGES.hairStyling}
                  alt="Elegant client seated inside a modern sunlit salon chair at Suca Exclusive"
                  containerClassName="aspect-[4/5] w-full shadow-[0_24px_60px_-24px_rgba(23,23,23,0.22)]"
                  className="object-center"
                />
              </div>

              {/* Offset Secondary Laundry Craft Image */}
              <div className="absolute left-0 bottom-0 w-[52%] sm:w-[46%] border-4 sm:border-[6px] border-[#F7F3EC] bg-[#F7F3EC] shadow-[0_18px_40px_-18px_rgba(23,23,23,0.28)]">
                <EditorialImage
                  src={IMAGES.laundryWashing}
                  alt="Freshly laundered and folded white shirts and cream towels on a travertine surface"
                  containerClassName="aspect-[4/3] w-full"
                  className="object-left-bottom"
                />
              </div>

              {/* Subtle Champagne Gold Architectural Hairline Frame */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-4 -right-4 w-32 h-32 border-t border-r border-[#C5A46D]/55 pointer-events-none"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
