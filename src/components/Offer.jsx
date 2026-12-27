import { useTranslation } from 'react-i18next';
import { Check } from 'lucide-react';
import site from '../config';

// The offer for a potential buyer: what is included, the price, the domain
// term and what happens after payment. Hidden when forSale.enabled = false.
const TEXT = {
  es: {
    title: 'Dominio y web en venta',
    intro: 'Todo esto por {price}, pago único.',
    inclTitle: 'Qué incluye',
    incl: [
      'El dominio tenerifedetailing.com',
      'La web completa en 4 idiomas (ES, EN, DE, RU), adaptada a móviles',
      'El código fuente',
      'La adaptación: tu nombre, contactos, horario, servicios y fotos, y la publicación',
    ],
    domainTitle: 'Plazo del dominio',
    domain: 'Pagado hasta el {date}. Después hay que renovarlo cada año o se pierde. La renovación en Spaceship cuesta hoy {renew} al año más {fee} de tasa ICANN (los precios pueden cambiar). La renovación automática está desactivada: actívala en tu cuenta.',
    stepsTitle: 'Cómo comprar',
    steps: [
      'Pulsa «Comprar» y paga en Spaceship (necesitas una cuenta gratuita).',
      'El dominio pasa a tu cuenta de Spaceship.',
      'Para la adaptación, responde en el chat donde el vendedor te envió este enlace.',
    ],
    notTitle: 'Conviene saber',
    not: 'El hosting no está incluido: la web debe pasar a tu propio alojamiento. No se venden visitas, clientes ni ingresos. Las fotos de la galería son de muestra.',
    buy: 'Comprar por {price}',
  },
  en: {
    title: 'Domain and website for sale',
    intro: 'All of this for {price}, one-time payment.',
    inclTitle: 'What you get',
    incl: [
      'The domain tenerifedetailing.com',
      'The complete website in 4 languages (ES, EN, DE, RU), mobile friendly',
      'The source code',
      'Adaptation: your name, contacts, hours, services and photos, and publishing',
    ],
    domainTitle: 'Domain term',
    domain: 'Paid until {date}. After that it must be renewed every year or you lose it. Renewal at Spaceship currently costs {renew} a year plus a {fee} ICANN fee (prices can change). Auto-renewal is off: switch it on in your account.',
    stepsTitle: 'How to buy',
    steps: [
      'Press “Buy” and pay at Spaceship (a free account is needed).',
      'The domain moves to your Spaceship account.',
      'For the adaptation, reply in the chat where the seller sent you this link.',
    ],
    notTitle: 'Good to know',
    not: 'Hosting is not included: the website has to move to your own hosting. No traffic, clients or revenue are sold. Gallery photos are samples.',
    buy: 'Buy for {price}',
  },
  de: {
    title: 'Domain und Website zu verkaufen',
    intro: 'Alles zusammen für {price}, einmalig.',
    inclTitle: 'Das bekommen Sie',
    incl: [
      'Die Domain tenerifedetailing.com',
      'Die komplette Website in 4 Sprachen (ES, EN, DE, RU), mobiltauglich',
      'Den Quellcode',
      'Die Anpassung: Ihr Name, Kontakte, Öffnungszeiten, Leistungen und Fotos, samt Veröffentlichung',
    ],
    domainTitle: 'Laufzeit der Domain',
    domain: 'Bezahlt bis {date}. Danach muss sie jedes Jahr verlängert werden, sonst geht sie verloren. Die Verlängerung bei Spaceship kostet derzeit {renew} pro Jahr plus {fee} ICANN-Gebühr (Preise können sich ändern). Die automatische Verlängerung ist aus: Aktivieren Sie sie in Ihrem Konto.',
    stepsTitle: 'So kaufen Sie',
    steps: [
      'Auf „Kaufen“ klicken und bei Spaceship bezahlen (kostenloses Konto nötig).',
      'Die Domain wird in Ihr Spaceship-Konto übertragen.',
      'Für die Anpassung antworten Sie im Chat, in dem der Verkäufer Ihnen diesen Link geschickt hat.',
    ],
    notTitle: 'Gut zu wissen',
    not: 'Hosting ist nicht enthalten: Die Website muss auf Ihr eigenes Hosting umziehen. Es werden keine Besucher, Kunden oder Umsätze verkauft. Die Galeriefotos sind Beispiele.',
    buy: 'Für {price} kaufen',
  },
  ru: {
    title: 'Домен и сайт продаются',
    intro: 'Всё это за {price}, разовый платёж.',
    inclTitle: 'Что входит',
    incl: [
      'Домен tenerifedetailing.com',
      'Готовый сайт на 4 языках (ES, EN, DE, RU), удобный на телефоне',
      'Исходный код',
      'Адаптация: ваше название, контакты, часы работы, услуги и фото, и публикация',
    ],
    domainTitle: 'Срок домена',
    domain: 'Оплачен до {date}. Дальше его нужно продлевать каждый год, иначе вы его потеряете. Продление в Spaceship сейчас стоит {renew} в год плюс сбор ICANN {fee} (цены могут меняться). Автопродление выключено: включите его в своём аккаунте.',
    stepsTitle: 'Как купить',
    steps: [
      'Нажмите «Купить» и оплатите в Spaceship (нужен бесплатный аккаунт).',
      'Домен переходит в ваш аккаунт Spaceship.',
      'Для адаптации ответьте в чате, где продавец прислал вам эту ссылку.',
    ],
    notTitle: 'Важно знать',
    not: 'Хостинг не входит в цену: сайт нужно перенести на ваш хостинг. Посетители, клиенты и доход не продаются. Фото в галерее демонстрационные.',
    buy: 'Купить за {price}',
  },
};

export default function Offer() {
  const { i18n } = useTranslation();
  const { enabled, url, price, domainExpires, renewPrice, icannFee } = site.forSale;
  if (!enabled) return null;

  const lang = (i18n.resolvedLanguage || i18n.language || 'es').slice(0, 2);
  const x = TEXT[lang] || TEXT.es;
  const date = new Intl.DateTimeFormat(lang, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
    .format(new Date(domainExpires))
    .replace(/ г\.$/, '');
  const fill = (s) => s
    .replace('{price}', price)
    .replace('{date}', date)
    .replace('{renew}', renewPrice)
    .replace('{fee}', icannFee);
  const heading = 'text-sm font-black uppercase tracking-widest text-blue-400 mb-4';

  return (
    <section id="offer" className="py-24 bg-[#0a0a0a] border-t border-white/10 scroll-mt-16">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-tight mb-4">{x.title}</h2>
        <p className="text-xl text-gray-300 mb-12">{fill(x.intro)}</p>

        <div className="grid md:grid-cols-2 gap-10 text-gray-300 leading-relaxed">
          <div>
            <h3 className={heading}>{x.inclTitle}</h3>
            <ul className="space-y-3">
              {x.incl.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check size={18} className="shrink-0 mt-1 text-blue-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className={heading}>{x.stepsTitle}</h3>
            <ol className="space-y-3 list-decimal pl-5">
              {x.steps.map((item) => <li key={item}>{item}</li>)}
            </ol>
          </div>
          <div>
            <h3 className={heading}>{x.domainTitle}</h3>
            <p>{fill(x.domain)}</p>
          </div>
          <div>
            <h3 className={heading}>{x.notTitle}</h3>
            <p>{x.not}</p>
          </div>
        </div>

        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-12 inline-block bg-blue-600 hover:bg-blue-500 text-white px-10 py-4 rounded-full font-black uppercase tracking-widest text-sm transition-colors"
        >
          {fill(x.buy)}
        </a>
      </div>
    </section>
  );
}
