import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/business';

export function FloatingWhatsApp() {
  const whatsappHref = buildWhatsAppUrl();

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Suca Exclusive on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 h-12 px-4 sm:px-5 bg-[#171717] text-white border border-[#C5A46D] shadow-[0_14px_32px_-8px_rgba(23,23,23,0.45)] hover:bg-[#C5A46D] hover:text-[#171717] transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D]"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="text-xs font-medium tracking-[0.12em] uppercase">
        WhatsApp
      </span>
    </a>
  );
}
