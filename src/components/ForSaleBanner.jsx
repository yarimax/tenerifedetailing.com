import { useState } from 'react';
import { Tag, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import site from '../config';

// Slim bar at the bottom of the page announcing that the domain and site
// are for sale. Turn it off in src/config.js (forSale.enabled = false).
export default function ForSaleBanner() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(true);

  if (!site.forSale.enabled || !open) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-blue-600/95 backdrop-blur-md border-t border-white/20 text-white">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-3 text-xs sm:text-sm">
        <Tag size={18} className="shrink-0" />
        <p className="flex-grow font-semibold leading-snug">
          {t('SALE_TEXT', { price: site.forSale.price })}
        </p>
        <a
          href={site.forSale.url}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 bg-white text-blue-700 px-4 py-2 rounded-full font-black uppercase tracking-wider text-[11px] hover:bg-blue-50 transition-colors"
        >
          {t('SALE_CTA')}
        </a>
        <button
          onClick={() => setOpen(false)}
          aria-label={t('SALE_CLOSE')}
          className="shrink-0 p-1 rounded-full hover:bg-white/20 transition-colors"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
