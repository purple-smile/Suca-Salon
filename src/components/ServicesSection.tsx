import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  BUSINESS_INFO,
  HAIR_SERVICES,
  LAUNDRY_SERVICES,
  ServiceItem,
  buildWhatsAppUrl,
} from '../data/business';
import { EditorialImage } from './EditorialImage';

type ServiceCategoryFilter = 'all' | 'hair' | 'laundry';

function ServiceCard({ service }: { service: ServiceItem }) {
  const enquiryHref = buildWhatsAppUrl(
    `${BUSINESS_INFO.defaultWhatsAppMessage} (Service enquiry: ${service.title})`
  );

  return (
    <article className="group flex flex-col bg-[#FFFFFF] border border-[#171717]/10 hover:border-[#C5A46D]/70 transition-colors duration-200">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F7F3EC]">
        <EditorialImage
          src={service.image}
          alt={service.imageAlt}
          fallbackTitle={service.title}
          containerClassName="w-full h-full"
          className={`transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
            service.imageClassName ?? ''
          }`}
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <p className="text-xs tracking-[0.12em] text-[#777777]">
            {service.category === 'hair' ? 'Hair & Beauty' : 'Laundry Services'}
          </p>
          <h4 className="mt-2 font-editorial text-2xl font-medium text-[#171717] leading-snug">
            {service.title}
          </h4>
          <p className="mt-3 text-sm leading-[1.7] text-[#5E5A54]">
            {service.description}
          </p>
        </div>

        <div className="mt-6 pt-5 border-t border-[#171717]/8">
          <a
            href={enquiryHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-between w-full text-xs font-medium tracking-[0.14em] uppercase text-[#171717] group-hover:text-[#A6854E] transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A46D]"
          >
            <span>Enquire on WhatsApp</span>
            <ArrowUpRight
              className="w-4 h-4 text-[#C5A46D] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </article>
  );
}

export function ServicesSection() {
  const [activeFilter, setActiveFilter] = useState<ServiceCategoryFilter>('all');

  const showHair = activeFilter === 'all' || activeFilter === 'hair';
  const showLaundry = activeFilter === 'all' || activeFilter === 'laundry';

  const filterOptions: { id: ServiceCategoryFilter; label: string }[] = [
    { id: 'all', label: 'All Services' },
    { id: 'hair', label: 'Hair & Beauty' },
    { id: 'laundry', label: 'Laundry Services' },
  ];

  return (
    <section id="services" className="bg-[#FFFFFF] text-[#171717] py-20 sm:py-28 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header + Interactive Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#171717]/10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-4">
              <span className="h-px w-8 bg-[#C5A46D]" aria-hidden="true" />
              <p className="text-xs tracking-[0.16em] uppercase text-[#777777] font-medium">
                Our Services
              </p>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[3.1rem] font-medium leading-[1.12] text-[#171717]">
              Curated Care for Hair &amp; Wardrobe.
            </h2>
            <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#5E5A54]">
              Explore our dual offering of unisex salon services and attentive
              laundry care. Reach out via WhatsApp for availability and tailored
              assistance.
            </p>
          </div>

          {/* Interactive Category Switcher */}
          <div
            role="tablist"
            aria-label="Filter service categories"
            className="inline-flex items-center bg-[#F7F3EC] p-1 self-start lg:self-end"
          >
            {filterOptions.map((option) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option.id)}
                  className={`px-4 py-2.5 text-xs font-medium tracking-[0.1em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D] ${
                    isActive
                      ? 'bg-[#171717] text-white'
                      : 'text-[#5E5A54] hover:text-[#171717]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category A: Hair & Beauty */}
        {showHair && (
          <div className="mt-14">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-8">
              <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-[#171717]">
                01. Hair &amp; Beauty
              </h3>
              <p className="text-xs tracking-[0.12em] uppercase text-[#777777]">
                Unisex Styling · Grooming · Treatments · Care
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
              {HAIR_SERVICES.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          </div>
        )}

        {/* Category B: Laundry Services */}
        {showLaundry && (
          <div className={showHair ? 'mt-20 pt-16 border-t border-[#171717]/10' : 'mt-14'}>
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-8">
              <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-[#171717]">
                02. Laundry Services
              </h3>
              <p className="text-xs tracking-[0.12em] uppercase text-[#777777]">
                Washing · Ironing · Laundry Care · Garment Care
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
              {LAUNDRY_SERVICES.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          </div>
        )}

        {/* Transparent Editable Menu Notice */}
        <p className="mt-14 pt-6 border-t border-[#171717]/8 text-xs sm:text-sm leading-relaxed text-[#777777] max-w-3xl">
          Note: The service categories above are presented as editable
          placeholders for demonstration purposes. Please contact Suca Exclusive
          directly via WhatsApp or phone to confirm specific services and
          availability.
        </p>
      </div>
    </section>
  );
}
