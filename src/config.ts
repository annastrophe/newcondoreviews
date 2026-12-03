// ─────────────────────────────────────────────────────────────
// Site-wide settings. Edit these, commit, and the site rebuilds.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  name: 'New Condo Reviews',
  short: 'NCR',
  url: 'https://newcondoreviews.com',
  tagline: 'Independent research on Singapore new launch condos and ECs.',
  description:
    'Land sales, confirmed project details, honest reviews and launch-day results for every upcoming Singapore new launch condo and EC. Written by an independent research desk.',
  author: 'NCR Research Desk',
};

// Where enquiry forms are delivered (FormSubmit.co).
// The first submission sends an activation email to this address — click the link once.
export const FORM_EMAIL = 'info@newcondoreviews.com';

// CEA Practice Guidelines on Ethical Advertising: name, registration number and
// contact number of the salesperson, plus agency name and licence number.
// Shown in small print on enquiry forms and in the footer only.
export const SALESPERSONS = [
  { name: 'Andik Imran', ceaReg: 'R061801F', phone: '+65 8736 8736', url: 'https://andikimran.com' },
  { name: 'Mirta Syazanna', ceaReg: 'R070524E', phone: '+65 9710 8150', url: 'https://mirta.me' },
];
export const AGENCY = { name: 'PropNex Realty Pte Ltd', licence: 'L3008022J' };

// Returns HTML (names link to each salesperson's site). Render with set:html.
export const disclosureLine = () =>
  SALESPERSONS.map(
    (s) => `<a href="${s.url}" target="_blank" rel="noopener">${s.name}</a> (CEA Reg. No. ${s.ceaReg}, ${s.phone})`
  ).join(' and ') + ` · ${AGENCY.name}, Estate Agent Licence No. ${AGENCY.licence}`;
