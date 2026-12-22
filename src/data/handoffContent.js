import retailDashboardDesktop from '../assets/handoff/screenshots/retail-dashboard-desktop.webp';
import retailPosDesktop from '../assets/handoff/screenshots/retail-pos-desktop.webp';
import retailProductsDesktop from '../assets/handoff/screenshots/retail-products-desktop.webp';
import retailDashboardMobile from '../assets/handoff/screenshots/retail-dashboard-mobile.webp';

import salonDashboardDesktop from '../assets/handoff/screenshots/salon-dashboard-desktop.webp';
import salonPosDesktop from '../assets/handoff/screenshots/salon-pos-desktop.webp';
import salonServicesPackagesDesktop from '../assets/handoff/screenshots/salon-services-packages-desktop.webp';
import salonDashboardMobile from '../assets/handoff/screenshots/salon-dashboard-mobile.webp';

import clinicDashboardDesktop from '../assets/handoff/screenshots/aesthetic-clinic-dashboard-desktop.webp';
import clinicPosDesktop from '../assets/handoff/screenshots/aesthetic-clinic-pos-desktop.webp';
import clinicDashboardMobile from '../assets/handoff/screenshots/aesthetic-clinic-dashboard-mobile.webp';

import retailIcon from '../assets/handoff/sector-icons/retail.svg';
import salonIcon from '../assets/handoff/sector-icons/salon.svg';
import aestheticClinicIcon from '../assets/handoff/sector-icons/aesthetic-clinic.svg';
import hotelHospitalityIcon from '../assets/handoff/sector-icons/hotel-hospitality.svg';
import gymFitnessIcon from '../assets/handoff/sector-icons/gym-fitness.svg';
import clinicWellnessIcon from '../assets/handoff/sector-icons/clinic-wellness.svg';
import dentalClinicIcon from '../assets/handoff/sector-icons/dental-clinic.svg';
import serviceCenterIcon from '../assets/handoff/sector-icons/service-center.svg';
import wholesaleDistributionIcon from '../assets/handoff/sector-icons/wholesale-distribution.svg';

export const BRAND_IDENTITY = {
  brand: 'ManageO POS',
  asOf: '2026-12-12',
  positioning: 'One business platform, tailored to the way you work.',
  heroHeadlinePrefix: 'One business platform.',
  heroHeadlineAccent: 'The workspace your business needs.',
  heroSubheading:
    'Manage sales, stock and daily operations with ManageO POS — plus dedicated appointment, package and treatment workflows for salons and aesthetic clinics.',
};

export const AVAILABLE_PANELS = [
  {
    slug: 'retail',
    name: 'Retail Store',
    shortName: 'Retail',
    status: 'available',
    statusLabel: 'Available Workspace',
    audience: 'Shops, counters & store teams',
    accent: 'blue',
    icon: retailIcon,
    headline: 'Sell confidently. Keep stock in view.',
    summary:
      'Product sales, inventory control and everyday shop operations united in one fast workspace.',
    features: [
      'Product catalog with categories, brands, units, and auto or manual SKUs',
      'POS cart, configured payment workflows, receipts, registers and returns',
      'Stock adjustments, audits, low-stock alerts and inter-branch transfers',
      'Suppliers, purchase orders and stock receiving workflows',
      'Customers, accounts, expenses and role-authorized financial reports',
      'Scoped offline cash billing on prepared, authorized retail devices (subject to sync & reconciliation)',
    ],
    captures: {
      dashboard: {
        src: retailDashboardDesktop,
        alt: 'ManageO Retail Store — desktop dashboard overview',
        caption: 'Retail Dashboard (/dashboard) — sales, purchases, stock value, and branch visibility.',
        route: '/dashboard',
      },
      operations: {
        src: retailPosDesktop,
        alt: 'ManageO Retail Store — Point of Sale register checkout screen',
        caption: 'Retail Point of Sale (/sales) — barcode/search lookup, cart, payment options, and offline-ready cash register bar.',
        route: '/sales',
      },
      catalog: {
        src: retailProductsDesktop,
        alt: 'ManageO Retail Store — products and inventory table view',
        caption: 'Products & Inventory (/products) — filter by category, brand, stock status, or barcode lookup.',
        route: '/products',
      },
      mobile: {
        src: retailDashboardMobile,
        alt: 'ManageO Retail Store — mobile responsive dashboard layout',
        caption: 'Mobile Web View (390px) — responsive retail KPI cards and branch selector.',
        route: '/dashboard',
      },
    },
    qualification:
      'Offline cash billing requires prior online authorization and cached catalog data on that device; reconnection reconciliation may apply.',
  },
  {
    slug: 'salon',
    name: 'Salon & Beauty',
    shortName: 'Salon',
    status: 'available',
    statusLabel: 'Available Workspace',
    audience: 'Salon owners, stylists & front desk',
    accent: 'purple',
    icon: salonIcon,
    headline: 'Keep bookings, services and sales together.',
    summary:
      'A service-led workspace built for salon owners, practitioners, stylists and front-desk coordinators.',
    features: [
      'Appointment calendar synced with practitioner working hours and availability',
      'Services, multi-session packages and session plan tracking',
      'Combined service, package, retail product and mixed checkout carts',
      'Staff attendance, working hours, commission and payroll oversight views',
      'Customer records, loyalty tracking and consent-aware appointment reminders',
      'Clear split between retail items for sale vs. internal service-use inventory',
    ],
    captures: {
      dashboard: {
        src: salonDashboardDesktop,
        alt: 'ManageO Salon & Beauty — desktop dashboard overview',
        caption: 'Salon & Beauty Dashboard (/dashboard) — appointments, walk-ins, quick actions, and service KPIs.',
        route: '/dashboard',
      },
      operations: {
        src: salonPosDesktop,
        alt: 'ManageO Salon & Beauty — walk-in POS service and package checkout',
        caption: 'Salon Walk-in / POS (/sales) — dedicated tabs for Service Sale, Package Sale, and Product Sale.',
        route: '/sales',
      },
      catalog: {
        src: salonServicesPackagesDesktop,
        alt: 'ManageO Salon & Beauty — services and packages management view',
        caption: 'Services & Packages (/services-packages) — manage service menus, categories, and multi-session plans.',
        route: '/services-packages',
      },
      mobile: {
        src: salonDashboardMobile,
        alt: 'ManageO Salon & Beauty — mobile responsive dashboard layout',
        caption: 'Mobile Web View (390px) — responsive salon schedule cards and quick actions.',
        route: '/dashboard',
      },
    },
    qualification:
      'Bookings validate practitioner availability. Commission and payroll views support oversight rather than automated bank payouts.',
  },
  {
    slug: 'aesthetic-clinic',
    name: 'Aesthetic Clinic',
    shortName: 'Clinic',
    status: 'available',
    statusLabel: 'Available Workspace',
    audience: 'Clinic owners, doctors & clinical teams',
    accent: 'purple',
    icon: aestheticClinicIcon,
    headline: 'From patient booking to completed treatment.',
    summary:
      'Coordinate patients, verified clinical providers, treatment rooms, session packages and checkout.',
    features: [
      'Patient directory, appointments and verified clinical-provider scheduling',
      'Treatments, multi-category packages and multi-session care plans',
      'Optional custom per-session payment percentages (e.g. 50% / 50% / 0%)',
      'Treatment room & equipment matching plus confirmed internal product deduction on session completion',
      'Treatment, package, retail product and mixed sales checkout',
      'Granular roles (10 independently grantable settings areas) and consent-aware reminders',
    ],
    captures: {
      dashboard: {
        src: clinicDashboardDesktop,
        alt: 'ManageO Aesthetic Clinic — desktop dashboard with appointments and revenue overview',
        caption: 'Aesthetic Clinic Dashboard (/dashboard) — completed visits, revenue overview, and clinical quick actions.',
        route: '/dashboard',
      },
      operations: {
        src: clinicPosDesktop,
        alt: 'ManageO Aesthetic Clinic — Walk-in POS treatment, package, and product sale',
        caption: 'Clinic Walk-in / POS (/sales) — Treatment Sale, Package Sale, Product Sale, and Mixed Sale in one screen.',
        route: '/sales',
      },
      mobile: {
        src: clinicDashboardMobile,
        alt: 'ManageO Aesthetic Clinic — mobile responsive dashboard layout',
        caption: 'Mobile Web View (390px) — patient visits and revenue trends formatted for handheld screens.',
        route: '/dashboard',
      },
    },
    qualification:
      'Operations & scheduling platform; providers become bookable only after verification and availability rules pass.',
  },
];

export const PLANNED_SECTORS = [
  {
    slug: 'hotel-hospitality',
    name: 'Hotel & Hospitality',
    summary: 'Potential direction: stays, rooms and hospitality operations.',
    icon: hotelHospitalityIcon,
  },
  {
    slug: 'gym-fitness',
    name: 'Gym & Fitness',
    summary: 'Potential direction: memberships, classes and trainer scheduling.',
    icon: gymFitnessIcon,
  },
  {
    slug: 'clinic-wellness',
    name: 'Clinic & Wellness',
    summary: 'Potential direction: broader clinic and wellness workflows.',
    icon: clinicWellnessIcon,
  },
  {
    slug: 'dental-clinic',
    name: 'Dental Clinic',
    summary: 'Potential direction: dental appointments and treatment plans.',
    icon: dentalClinicIcon,
  },
  {
    slug: 'service-center',
    name: 'Service Center',
    summary: 'Potential direction: repair jobs and service tracking.',
    icon: serviceCenterIcon,
  },
  {
    slug: 'wholesale-distribution',
    name: 'Wholesale & Distribution',
    summary: 'Potential direction: bulk selling and distribution workflows.',
    icon: wholesaleDistributionIcon,
  },
];

export const FUTURE_RETAIL_CONCEPTS = [
  'Grocery and convenience shops',
  'Fashion and accessories',
  'Electronics and mobile shops',
  'Cosmetics and beauty retail',
];

export const SHARED_CAPABILITIES = [
  {
    id: 'sell-in-control',
    badge: 'Checkout & Sales',
    title: 'Sell and stay in control.',
    description:
      'Product or service selection, cart discounts, configured payment methods (Cash, Card, Mobile, Credit, Advance), receipt generation and returns in one unified screen.',
    highlight: 'Supports mixed sales (services + retail products) in Salon & Clinic panels',
    span: 'lg:col-span-7',
    tone: 'blue',
  },
  {
    id: 'know-your-stock',
    badge: 'Inventory & Purchasing',
    title: 'Know your stock.',
    description:
      'Track balances across branches, low-stock alerts, stock movements, audits, adjustments, inter-branch transfers, suppliers and purchase receiving.',
    highlight: 'Procedure-only supplies stay excluded from retail sellable stock',
    span: 'lg:col-span-5',
    tone: 'cyan',
  },
  {
    id: 'service-operations',
    badge: 'Bookings & Rooms',
    title: 'Keep service work organized.',
    description:
      'Coordinate customer or patient bookings against verified practitioner working hours, breaks, and required treatment rooms without double-booking.',
    highlight: 'Available in Salon & Beauty and Aesthetic Clinic workspaces',
    span: 'lg:col-span-4',
    tone: 'purple',
  },
  {
    id: 'packages-usage',
    badge: 'Multi-Session Packages',
    title: 'Make packages easier to manage.',
    description:
      'Build multi-category treatment or service packages with multiple visits and custom per-session payment schedules (such as 50% / 50% / 0%), deducting consumables upon completion.',
    highlight: 'Stock deduction occurs only on confirmed session completion',
    span: 'lg:col-span-4',
    tone: 'indigo',
  },
  {
    id: 'team-access',
    badge: 'Roles & Permissions',
    title: 'Give each team member the right access.',
    description:
      'Owners invite managers, cashiers and practitioners by email without duplicating accounts. Permissions govern what appears in the UI and across 10 independent Settings areas.',
    highlight: 'Branch & module scopes enforced by role grants',
    span: 'lg:col-span-4',
    tone: 'emerald',
  },
];

export const ONBOARDING_STEPS = [
  {
    step: '01',
    title: 'Create Account & Verify',
    description:
      'Start in the ManageO application with your name and email, complete password verification and any required account approval.',
  },
  {
    step: '02',
    title: 'Configure Your Business',
    description:
      'Set up your branches, catalog or services, staff roles, receipt preferences and optional local hardware Agent.',
  },
  {
    step: '03',
    title: 'Operate in Your Workspace',
    description:
      'Sign in to your authorized Retail, Salon & Beauty or Aesthetic Clinic workspace—seeing only the branches and tools granted to your role.',
  },
];

export const WORKFLOW_SPOTLIGHTS = {
  retail: {
    label: 'Retail Sale Flow',
    steps: [
      {
        title: 'Add Products & Opening Stock',
        detail: 'Create products with manual or short auto SKUs, optional photos, barcodes, categories, and opening balances.',
      },
      {
        title: 'Search, Scan & Build Cart',
        detail: 'Add items by search, barcode, or category into the POS cart and attach a walk-in or registered customer.',
      },
      {
        title: 'Record Payment & Issue Receipt',
        detail: 'Complete checkout with configured payment methods, print via local Agent where set up, and track stock & financials automatically.',
      },
    ],
  },
  clinic: {
    label: 'Clinic Appointment & Package Flow',
    steps: [
      {
        title: 'Verify Providers & Configure Rooms',
        detail: 'Invite doctors/practitioners by email, set active hours/breaks, and configure treatment rooms, services, or multi-session packages.',
      },
      {
        title: 'Select Eligible Slot & Confirm',
        detail: 'Pick or quick-add a patient, choose treatments or a purchased package, and book against genuine verified provider/room availability.',
      },
      {
        title: 'Complete Session & Deduct Usage',
        detail: 'Run the clinical workflow, confirm actual internal product consumption to update inventory, and collect the configured session payment percentage.',
      },
    ],
  },
};

export const HANDOFF_FAQS = [
  {
    question: 'Which business workspaces are currently available?',
    answer:
      'Retail Store, Salon & Beauty, and Aesthetic Clinic currently have full dedicated operational workspaces. Six additional sectors (Hotel & Hospitality, Gym & Fitness, Clinic & Wellness, Dental Clinic, Service Center, and Wholesale & Distribution) are shown on our roadmap as planned future directions.',
  },
  {
    question: 'Can team members have different levels of access?',
    answer:
      'Yes. Owners and authorized administrators manage invitations, roles, branch assignments, and permissions. Cashiers, stylists, managers, and clinicians see only the workspaces, branches, and 10 Settings areas granted to their role.',
  },
  {
    question: 'Does ManageO POS work on mobile devices?',
    answer:
      'The ManageO web application includes responsive layouts and mobile navigation views for desktop browsers, tablets, and smartphones—allowing owners and practitioners to inspect dashboards cleanly on mobile viewports. Native App Store/Play Store apps are not claimed here.',
  },
  {
    question: 'Can we print receipts and pair local hardware?',
    answer:
      'Yes. Receipt templates and local hardware/printing configuration are built into Settings using the local ManageO Agent where required. Compatible local printer hardware and Agent setup must be configured for your station.',
  },
  {
    question: 'Does everything in the platform work offline?',
    answer:
      'No. Scoped offline cash billing is a Retail Store capability that requires a previously prepared, authorized browser/device and cached data, with reconnection and reconciliation once back online. Other workflows and workspaces require active online access.',
  },
  {
    question: 'How do we create an account and sign in?',
    answer:
      'Click Create Account to register directly on the ManageO application server, complete email setup and any required business approval steps, and then use Sign In to enter your authorized workspace.',
  },
];

