import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  priority?: boolean;
  fallbackTitle?: string;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  priority = false,
  fallbackTitle,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#171717] text-[#F7F3EC] p-6 text-center ${containerClassName}`}
      >
        <Sparkles className="w-5 h-5 text-[#C5A46D] mb-2" aria-hidden="true" />
        <span className="font-editorial text-lg tracking-wide text-[#F7F3EC]">
          {fallbackTitle ?? 'Suca Exclusive'}
        </span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#171717]/5 ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    </div>
  );
}
