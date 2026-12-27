import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../data/business';
import { EditorialImage } from './EditorialImage';

type GalleryFilter = 'all' | 'salon' | 'laundry';

export function GallerySection() {
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visibleItems =
    filter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  const selectedItem: GalleryItem | null =
    selectedIndex !== null ? visibleItems[selectedIndex] ?? null : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex, visibleItems.length]);

  const filterTabs: { id: GalleryFilter; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'salon', label: 'Salon & Hair' },
    { id: 'laundry', label: 'Laundry Studio' },
  ];

  return (
    <section id="gallery" className="bg-[#F7F3EC] text-[#171717] py-20 sm:py-28 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-4">
              <span className="h-px w-8 bg-[#C5A46D]" aria-hidden="true" />
              <p className="text-xs tracking-[0.16em] uppercase text-[#777777] font-medium">
                Gallery
              </p>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[3.1rem] font-medium leading-[1.12] text-[#171717]">
              Inside the Studio &amp; Craft.
            </h2>
            <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#5E5A54]">
              A visual glimpse into the atmosphere, styling refinement, and crisp
              garment presentation envisioned for Suca Exclusive.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery images"
            className="inline-flex items-center bg-[#FFFFFF] border border-[#171717]/10 p-1 self-start lg:self-end"
          >
            {filterTabs.map((tab) => {
              const isActive = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setFilter(tab.id);
                    setSelectedIndex(null);
                  }}
                  className={`px-4 py-2 text-xs font-medium tracking-[0.1em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D] ${
                    isActive
                      ? 'bg-[#171717] text-white'
                      : 'text-[#5E5A54] hover:text-[#171717]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Photo Grid */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 ${
            filter === 'all' ? 'md:grid-cols-12' : 'md:grid-cols-2'
          } gap-5 lg:gap-6`}
        >
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`group relative text-left overflow-hidden bg-[#171717] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A46D] ${
                filter === 'all'
                  ? `${item.spanClass} ${
                      idx === 0 ? 'min-h-[300px] sm:min-h-[360px] md:min-h-[500px]' : 'aspect-[4/3]'
                    }`
                  : 'aspect-[4/3]'
              }`}
            >
              <EditorialImage
                src={item.image}
                alt={item.alt}
                fallbackTitle={item.title}
                containerClassName="w-full h-full"
                className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />

              {/* Subtle Measured Bottom Scrim */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#171717]/82 via-[#171717]/15 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-300"
              />

              {/* Hover Expand Affordance */}
              <span
                aria-hidden="true"
                className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center bg-[#171717]/65 text-white/90 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              >
                <Expand className="w-4 h-4" />
              </span>

              {/* Editorial Caption */}
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="text-[11px] tracking-[0.14em] uppercase text-[#DEC394]">
                  {item.categoryLabel}
                </p>
                <h3 className="mt-1 font-editorial text-xl sm:text-2xl font-medium text-white leading-snug">
                  {item.title}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Accessible Fullscreen Lightbox */}
      {selectedItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-50 bg-[#171717]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative max-w-5xl w-full flex flex-col bg-[#171717] border border-white/12"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
              <div>
                <p className="text-[11px] tracking-[0.14em] uppercase text-[#DEC394]">
                  {selectedItem.categoryLabel} · {selectedIndex + 1} / {visibleItems.length}
                </p>
                <h3 className="font-editorial text-xl sm:text-2xl text-white">
                  {selectedItem.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close image preview"
                className="w-10 h-10 flex items-center justify-center text-white/80 hover:text-[#DEC394] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-[#111111] max-h-[68vh] flex items-center justify-center overflow-hidden">
              <img
                src={selectedItem.image}
                alt={selectedItem.alt}
                referrerPolicy="no-referrer"
                className="max-h-[68vh] w-auto object-contain"
              />

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + visibleItems.length) % visibleItems.length
                      )
                    }
                    aria-label="Previous photograph"
                    className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center bg-[#171717]/80 border border-white/15 text-white hover:border-[#C5A46D] hover:text-[#DEC394] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((selectedIndex + 1) % visibleItems.length)
                    }
                    aria-label="Next photograph"
                    className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center bg-[#171717]/80 border border-white/15 text-white hover:border-[#C5A46D] hover:text-[#DEC394] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-4 border-t border-white/10">
              <p className="text-sm text-white/75 leading-relaxed">
                {selectedItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
