export const site = {
  name: 'Sushant Sharma & Co.',
  legalName: 'Sushant Sharma & Co.',
  category: 'Chartered Accountants',
  tagline: 'Chartered Accountants',
  proprietor: 'CA Sushant Sharma',
  membershipNo: '577432',
  frn: '042460N',
  phone: '+91 98553 16840',
  phoneHref: '+919855316840',
  whatsappNumber: '919855316840',
  email: 'casushant24@gmail.com',
  address: {
    line1: 'Behind Post Office',
    line2: 'New Colony',
    city: 'Mukerian',
    district: 'Hoshiarpur',
    state: 'Punjab',
    postalCode: '144211',
    country: 'India',
    full: 'Behind Post Office, New Colony, Mukerian, Punjab 144211',
  },
  hours: 'Monday – Saturday, 10:00 AM – 7:00 PM',
  hoursShort: 'Mon – Sat · 10 AM – 7 PM',
  closed: 'Sunday closed',
  rating: {
    value: 5.0,
    count: 82,
    source: 'public client ratings',
  },
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://sushantsharmaco.in',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Sushant%20Sharma%20%26%20Co%2C%20Behind%20Post%20Office%2C%20Mukerian%2C%20Punjab%20144211',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Sushant%20Sharma%20%26%20Co%2C%20Behind%20Post%20Office%2C%20Mukerian%2C%20Punjab%20144211',
  mapEmbedUrl:
    'https://www.google.com/maps?q=Sushant%20Sharma%20%26%20Co%2C%20Behind%20Post%20Office%2C%20Mukerian%2C%20Punjab%20144211&z=16&output=embed',
  justdialUrl:
    'https://www.justdial.com/Mukerian/Sushant-Sharma-Co-Behind-Mukeian-Post-Office-New-Colony/9999P1882-1882-241225052532-H9F8_BZDET',
  whatsappMessage:
    'Hello Sushant Sharma & Co., I would like to enquire about your professional services. Please share further details.',
};

export const whatsappLink = (message = site.whatsappMessage) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const serviceWhatsappLink = (service) =>
  whatsappLink(
    `Hello Sushant Sharma & Co., I would like to enquire about your ${service} service. Please share further details.`,
  );

export const navItems = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About Us', href: '#about', id: 'about' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Why Choose Us', href: '#why-us', id: 'why-us' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];
