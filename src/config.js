// ============================================================
//  SITE SETTINGS: change everything about the business here.
//  Every component reads from this file, so a new owner only
//  needs to edit this one file to make the site their own.
// ============================================================

const site = {
  // Brand shown in the logo and footer (three lines of the logo)
  brand: {
    line1: 'TENERIFE',
    line2: 'DETAILING',
    line3: 'LAB',
    fullName: 'Tenerife Detailing Lab',
  },

  // Public site address (used for SEO tags, sitemap and social previews)
  url: 'https://tenerifedetailing.com',

  // Contacts. Phone in international format, digits only for WhatsApp.
  phone: '+34633260683',
  whatsapp: '34633260683',
  instagram: 'https://www.instagram.com/detailermax/',

  // Shown in the "Contact" section and in Google business markup
  address: {
    street: 'C. de Valois, 33',
    city: 'Puerto de la Cruz',
    postalCode: '38400',
    region: 'Santa Cruz de Tenerife',
    country: 'ES',
  },
  openingHours: 'Mo-Fr 09:00-17:00',

  // "This site is for sale" banner. Set enabled: false after the sale.
  forSale: {
    enabled: true,
    url: 'https://tenerifedetailing.com',
    price: '$290',
  },
};

export const waLink = (text = '') =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

export default site;
