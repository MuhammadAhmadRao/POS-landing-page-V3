/**
 * Single configurable destination registry for ManageO POS app auth routes
 * and owner-approved contact/partner channels.
 */
const DEFAULT_APP_BASE_URL = 'https://85.13.213.132:8085';

export const APP_BASE_URL =
  import.meta.env.VITE_MANAGEO_APP_URL?.replace(/\/+$/, '') || DEFAULT_APP_BASE_URL;

export const PUBLIC_LINKS = {
  appBaseUrl: APP_BASE_URL,
  loginUrl: `${APP_BASE_URL}/login`,
  signupUrl: `${APP_BASE_URL}/signup`,
  forgotPasswordUrl: `${APP_BASE_URL}/forgot-password`,
  verifiedOn: '2026-12-12',
};

export const CONTACT_DETAILS = {
  phoneDisplay: '+92 300 5597769',
  phoneHref: 'tel:+923005597769',
  whatsappNumber: '923005597769',
  whatsappUrl:
    'https://wa.me/923005597769?text=Hello%20ManageO%20POS%20Team!%20I%20would%20like%20to%20book%20a%20demo%20or%20learn%20more.',
  email: 'asadrao.dev@gmail.com',
  emailHref: 'mailto:asadrao.dev@gmail.com',
  partnerName: 'Linsol',
  partnerUrl: 'https://linsol.pk',
  partnerLabel: 'linsol.pk',
};
