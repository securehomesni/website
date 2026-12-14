/**
 * BUSINESS DETAILS
 * ----------------------------------------------------------------------------
 * The single source of truth for name, contact details, accreditation and
 * navigation. Change something here and it updates the header, footer,
 * structured data and every page that uses it.
 *
 * Anything marked PLACEHOLDER must be replaced before launch.
 * Run `npm run placeholders` to list every remaining placeholder.
 *
 * Name, address and phone (NAP) must match the Google Business Profile
 * character for character, or local search rankings suffer.
 */

export const site = {
  name: 'Secure Homes NI', // PLACEHOLDER: trading name exactly as on Google Business Profile
  // The company that operates Secure Homes NI. Shown in the footer, privacy policy,
  // about page and beside every Google reviews mention.
  operator: {
    name: 'Unified Integrated Systems',
    url: 'https://www.unified-is.com/',
  },
  description:
    'SSAIB-registered installers of CCTV, intruder alarms and security lighting for homes in Belfast and across Northern Ireland.', // PLACEHOLDER: adjust to real service area
  established: '2010', // PLACEHOLDER: year the business started

  // Ofcom reserves 028 9649 6000–6999 for drama, so this cannot ring a real person.
  phone: {
    display: '028 9649 6000', // PLACEHOLDER
    href: 'tel:+442896496000', // PLACEHOLDER: international format, no spaces
    e164: '+442896496000', // PLACEHOLDER
  },

  // Service-area businesses can hide the street address (showStreet: false),
  // which matches how Google Business Profile handles them.
  address: {
    street: '', // PLACEHOLDER
    locality: 'Belfast',
    region: 'County Antrim', // PLACEHOLDER
    postcode: 'BT1 1AA', // PLACEHOLDER
    country: 'GB',
    showStreet: false,
  },

  hours: [
    { days: 'Monday to Friday', time: '8am to 6pm', schema: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '18:00' }, // PLACEHOLDER
    { days: 'Saturday', time: '9am to 1pm', schema: ['Saturday'], opens: '09:00', closes: '13:00' }, // PLACEHOLDER
  ],

  // Towns shown in "Areas we cover" and in LocalBusiness areaServed.
  // A town links to its own page when a matching file exists in src/content/locations/.
  areas: [
    'Belfast',
    'Lisburn',
    'Newtownabbey',
    'Holywood',
    'Bangor',
    'Newtownards',
    'Carrickfergus',
    'Antrim',
    'Ballyclare',
    'Comber',
    'Dundonald',
    'Carryduff',
  ], // PLACEHOLDER: confirm the real service area
  areaSummary: 'Belfast, North Down and South Antrim', // PLACEHOLDER

  ssaib: {
    registrationNumber: '000000', // PLACEHOLDER
    // PLACEHOLDER: link straight to the company's entry in the SSAIB directory if possible
    url: 'https://www.ssaib.org/',
  },

  reviews: {
    platform: 'Google',
    rating: '4.9', // PLACEHOLDER: never publish a rating you can't link to
    count: '67', // PLACEHOLDER: keep in step with the Google profile
    url: 'https://maps.google.com/?cid=919859653801671580&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAIYASAA&hl=en-GB&source=apiv3',
    // Shown on the location pages until there's a review from that area. This one was left for
    // Unified Integrated Systems (the operator), so the page says so. Replace with a local
    // Secure Homes NI review when there is one, and set `forOperator` to false.
    featured: {
      name: 'Nick Martin',
      text: 'Aaron and his team did a great job. The system install was quick and clean and fits right in with no mess. They were also very helpful in providing advice and tidying up some issues from previous contractors without being asked so I’m very pleased. Would definitely recommend.',
      forOperator: true,
    },
  },

  // "Why customers choose us" on the homepage. Keep each one concrete and provable.
  reasons: [
    { title: 'Emergency call-outs', text: 'If your alarm or cameras stop working, call us. We’ll get an engineer out as quickly as we can, including evenings and weekends.' }, // PLACEHOLDER: confirm hours and response times
    { title: 'Free home surveys', text: 'An engineer visits, walks round with you and recommends only what your home needs. No charge and no obligation.' },
    { title: '12-month guarantee', text: 'Every installation is guaranteed for 12 months, covering both equipment and workmanship.' },
    { title: 'Homeowner focused', text: 'Systems designed around how your family lives, explained in plain English, with an app that’s simple to use.' },
    { title: 'Competitive prices', text: 'Fixed quotes with no hidden extras, and no monthly fees unless you choose monitoring or servicing.' },
    { title: 'Excellent aftercare', text: 'Help on the phone when you need it, servicing plans, and the same team looking after your system for years.' },
  ],

  // Equipment brands we specialise in, shown on the service page named in `service`
  // (the file name in src/content/services/).
  // LOGOS: put the official logo files from Hikvision and Pyronix (e.g. from their installer or
  // partner portals) in public/brands/ and set `logo` to the path, e.g. '/brands/hikvision.svg'.
  // Until a logo is set, the brand name shows as text. Use the manufacturers' own files only.
  brands: [
    { name: 'Hikvision', role: 'CCTV specialists', service: 'cctv', logo: '', text: 'HD and 4K cameras and recorders, with the Hik-Connect app on your phone.' }, // PLACEHOLDER: logo
    { name: 'Pyronix', role: 'intruder alarm specialists', service: 'intruder-alarms', logo: '', text: 'Wired and wireless alarms, with the HomeControl+ app to set and unset from anywhere.' }, // PLACEHOLDER: logo
  ],

  // Christmas effects in the homepage hero: falling snow and a Secure Homes NI sleigh. It only runs between these dates (month-day),
  // checked in the visitor's browser, so it switches itself on and off each year
  // without a rebuild. Set show: false to turn it off completely.
  christmas: {
    show: true,
    from: '11-15',
    until: '01-06',
  },

  // Quote shown on the homepage. PLACEHOLDER: draft wording, to be approved by Aaron.
  director: {
    name: 'Aaron Ashton',
    role: 'Director',
    quote:
      'Most homeowners in Northern Ireland don’t want their home to feel like a fortress. They want to see who’s at the door, know the house is fine while they’re away, and have someone to ring if anything goes wrong. That’s what we build.',
  },

  // Homepage bundle builder. Customers choose what they need; the discount grows with
  // how much they combine. No prices are shown: the final price is on the written quote.
  // Set `show: false` to hide the section.
  bundle: {
    show: true,
    discounts: {
      twoServices: 10, // % off when two of CCTV, alarm and lighting are combined. PLACEHOLDER
      threeServices: 15, // % off when all three are combined. PLACEHOLDER
      largeSystemBonus: 5, // extra % for a larger bundle... PLACEHOLDER
      largeSystemFrom: 8, // ...of this many devices (cameras + sensors + lights) or more. PLACEHOLDER
    },
    // Starting values and limits for each choice
    cameras: { start: 2, max: 16 },
    sensors: { start: 4, max: 20 },
    lights: { start: 1, max: 10 },
    terms: 'Your discount is applied to the equipment and installation on your fixed quote, after a free survey.', // PLACEHOLDER
  },

  // Social profiles shown as icons in the footer. Leave a URL empty to hide that icon.
  social: {
    facebook: '', // PLACEHOLDER: Secure Homes NI Facebook page
    instagram: '', // PLACEHOLDER: Secure Homes NI Instagram
    linkedin: '', // PLACEHOLDER: Secure Homes NI LinkedIn page
    google: 'https://maps.google.com/?cid=919859653801671580', // Google Business Profile
  },

  analytics: {
    // Cloudflare Web Analytics token. Leave empty if you switch analytics on
    // in the Cloudflare Pages dashboard instead (it injects the script for you).
    cloudflareToken: '',
  },
} as const;

// Where the services section lives: /home-security/ and /home-security/cctv/ etc.
// Old /services/ addresses redirect here (see public/_redirects).
export const servicesBase = '/home-security';

// Services that get their own page for each location, e.g. /areas/bangor/cctv/.
// Security lighting and repairs deliberately don't: they link to the main service page instead.
// Option ticked on the call-back form for each service (must match forms/QuoteForm.astro)
export const serviceInterest: Record<string, string> = {
  cctv: 'CCTV',
  'intruder-alarms': 'Intruder alarm',
  'security-lighting': 'Security lighting',
};
/** Link to the call-back form with options ticked, e.g. quoteLink('CCTV') */
export const quoteLink = (...interests: string[]) =>
  interests.length
    ? `/contact/?${interests.map((i) => `interest=${encodeURIComponent(i).replace(/%20/g, '+')}`).join('&')}#quote`
    : '/contact/#quote';

export const locationServices = ['cctv', 'intruder-alarms'];
// Page titles for those pages: "CCTV Installation in Bangor"
export const locationServiceTitles: Record<string, string> = {
  cctv: 'CCTV installation',
  'intruder-alarms': 'Intruder alarm installation',
};

export const nav = [
  { label: 'Services', href: `${servicesBase}/` },
  { label: 'Areas we cover', href: '/areas/' },
  { label: 'About us', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
] as const;

export const legalNav = [
  { label: 'Privacy policy', href: '/privacy-policy/' },
  { label: 'Accessibility statement', href: '/accessibility-statement/' },
] as const;

// The main call to action, used on buttons across the site.
// Buttons link to the call-back form on the contact page.
export const ctaLabel = 'Request a call back';
export const ctaHref = '/contact/#quote';
