import React, { Suspense, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ForSaleBanner from './components/ForSaleBanner';
import Offer from './components/Offer';
import { MessageCircle } from 'lucide-react';
import site, { waLink } from './config';

// Keeps <html lang>, the page title and the description in the visitor's language.
function useLocalizedHead() {
  const { t, i18n } = useTranslation();
  useEffect(() => {
    const lang = (i18n.resolvedLanguage || i18n.language || 'es').slice(0, 2);
    document.documentElement.lang = lang;
    document.title = t('META_TITLE');
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', t('META_DESC'));
  }, [i18n.language, i18n.resolvedLanguage, t]);
}

function Page() {
  const { t } = useTranslation();
  useLocalizedHead();

  return (
    <div
      className={`bg-[#050505] min-h-screen text-white font-sans selection:bg-blue-500/30 relative ${
        site.forSale.enabled ? 'pb-16' : ''
      }`}
    >
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <Contact />
        <Offer />
      </main>
      <Footer />

      {/* Floating WhatsApp button (only when a number is set in config) */}
      {site.whatsapp && (
      <a
        href={waLink(t('WA_PREFILL'))}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className={`fixed right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-all hover:scale-110 flex items-center justify-center border border-white/20 ${
          site.forSale.enabled ? 'bottom-20' : 'bottom-6'
        }`}
      >
        <MessageCircle size={28} />
      </a>
      )}

      <ForSaleBanner />
    </div>
  );
}

function App() {
  return (
    <Suspense fallback={<div className="bg-[#050505] min-h-screen" />}>
      <Page />
    </Suspense>
  );
}

export default App;
