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
  url: 'https://www.tenerifedetailing.com',

  // Contacts. Leave a field empty ('') to hide its button on the site.
  // phone: international format, e.g. '+34600000000'
  // whatsapp: digits only, e.g. '34600000000'
  // instagram: full profile link, e.g. 'https://www.instagram.com/yourbusiness/'
  phone: '',
  whatsapp: '',
  instagram: '',

  // Shown in the "Contact" section and in Google business markup.
  // Leave street empty to hide the address.
  address: {
    street: '',
    city: '',
    postalCode: '',
    region: 'Tenerife',
    country: 'ES',
  },
  // Opening hours for Google, e.g. 'Mo-Fr 09:00-18:00'. Empty = not shown.
  openingHours: '',
  // Opening hours text shown on the page, per language. Empty = not shown.
  hoursText: { es: '', en: '', de: '', ru: '' },

  // "This site is for sale" banner and offer section.
  // Set enabled: false after the sale to remove both.
  forSale: {
    enabled: true,
    // Spaceship "buy now" link: adds the domain to the buyer's cart.
    url: 'https://www.spaceship.com/marketplace/buy-now/x1_yhMBNDDjUsTDocNcc9G/tenerifedetailing.com',
    price: '$290',
    domainExpires: '2027-03-24',
    renewPrice: '$10.68',
    icannFee: '$0.20',
  },
};

export const waLink = (text = '') =>
  site.whatsapp
    ? `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`
    : '';

export const hasContacts = () => Boolean(site.whatsapp || site.phone || site.instagram);

export default site;
