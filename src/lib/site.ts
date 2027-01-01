 
export const SITE = {
  name: 'SibExport',
  domain: 'https://sibexport.ir',
  language: 'en',
  locale: 'en_US',
  tagline: 'From Iranian Orchards to Global Markets',
  supportingTagline:
    'Premium Iranian Apples and Processed Apple Products for Global Markets',
  description:
    'SibExport connects international buyers with Iranian apple sourcing opportunities, including fresh red, golden and green apples, dried apples, apple juice concentrate and other apple-based products. Explore product specifications, export information and request a quotation.',
  keywords: [
    'Iranian apple export',
    'apple supplier Iran',
    'fresh apple exporter',
    'Iranian apples wholesale',
    'red apple export',
    'golden apple export',
    'green apple export',
    'dried apple export',
    'apple juice concentrate supplier',
    'apple puree export',
    'bulk apple supplier',
    'apple export from Iran',
  ],
} as const;

export const CONTACT = {
  whatsappNational: '09143403431',
  whatsappInternational: '+989143403431',
  whatsappUrl: 'https://wa.me/989143403431',
  phoneNational: '04433465524',
  phoneInternational: '+984433465524',
  phoneUrl: 'tel:+984433465524',
  email: 'sanat.abr@gmail.com',
  emailUrl: 'mailto:sanat.abr@gmail.com',
  address:
    'Akay Trade Office, Tila Street, Azadegan Street, Urmia, West Azerbaijan, Iran.',
} as const;

export const SOCIAL = {
  facebook: 'https://www.facebook.com/share/18aBjqpNMT/',
  instagram:
    'https://www.instagram.com/iran.sourcing.hub?lqvp=MTFqMmIyajhub2F6cQ==',
  linkedin:
    'https://www.linkedin.com/in/vahid-gholipour-81a13996/',
} as const;

export type NavLink = {
  label: string;
  href: string;
};

export type NavGroup = {
  label: string;
  href?: string;
  children: NavLink[];
};

// Main navigation
export const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Home',
    href: '/',
    children: [],
  },
  {
    label: 'Fresh Apples',
    href: '/iranian-apple-varieties/',
    children: [
      {
        label: 'All Iranian Apple Varieties',
        href: '/iranian-apple-varieties/',
      },
      {
        label: 'Red Apple Export',
        href: '/red-apple-export/',
      },
      {
        label: 'Golden Apple Export',
        href: '/golden-apple-export/',
      },
      {
        label: 'Green Apple Export',
        href: '/green-apple-export/',
      },
    ],
  },
  {
    label: 'Processed Apple Products',
    href: '/processed-apple-products/',
    children: [
      {
        label: 'Dried Apple Export',
        href: '/dried-apple-export/',
      },
      {
        label: 'Apple Juice Concentrate',
        href: '/apple-juice-concentrate-export/',
      },
      {
        label: 'Apple Puree',
        href: '/apple-puree-export/',
      },
      {
        label: 'Apple Juice',
        href: '/apple-juice-export/',
      },
      {
        label: 'Apple Cider Vinegar',
        href: '/apple-cider-vinegar-export/',
      },
      {
        label: 'Apple Pectin',
        href: '/apple-pectin-export/',
      },
      {
        label: 'Apple Pomace',
        href: '/apple-pomace-export/',
      },
      {
        label: 'Apple Powder',
        href: '/apple-powder-export/',
      },
    ],
  },
  {
    label: 'Export Resources',
    href: '/apple-export-process/',
    children: [
      {
        label: 'Quality & Specifications',
        href: '/apple-quality-specifications/',
      },
      {
        label: 'Apple Packaging',
        href: '/apple-packaging/',
      },
      {
        label: 'Export Process',
        href: '/apple-export-process/',
      },
      {
        label: 'Export Destinations',
        href: '/export-destinations/',
      },
      {
        label: 'Frequently Asked Questions',
        href: '/faq/',
      },
    ],
  },
  {
    label: 'Business Network',
    href: '/business-network/',
    children: [],
  },
  {
    label: 'Blog',
    href: '/blog/',
    children: [],
  },
  {
    label: 'About',
    href: '/about/',
    children: [],
  },
  {
    label: 'Contact',
    href: '/contact/',
    children: [],
  },
];

// Generate a flat navigation list without duplicate URLs
export const NAV_LINKS: NavLink[] = Array.from(
  new Map(
    NAV_GROUPS.flatMap((group) => [
      ...(group.href
        ? [{ label: group.label, href: group.href }]
        : []),
      ...group.children,
    ]).map((link) => [link.href, link])
  ).values()
);

export const FRESH_APPLE_LINKS: NavLink[] = [
  {
    label: 'Iranian Apple Varieties',
    href: '/iranian-apple-varieties/',
  },
  {
    label: 'Red Apple Export',
    href: '/red-apple-export/',
  },
  {
    label: 'Golden Apple Export',
    href: '/golden-apple-export/',
  },
  {
    label: 'Green Apple Export',
    href: '/green-apple-export/',
  },
];

export const PROCESSED_PRODUCT_LINKS: NavLink[] = [
  {
    label: 'All Processed Apple Products',
    href: '/processed-apple-products/',
  },
  {
    label: 'Dried Apple Export',
    href: '/dried-apple-export/',
  },
  {
    label: 'Apple Juice Concentrate',
    href: '/apple-juice-concentrate-export/',
  },
  {
    label: 'Apple Puree Export',
    href: '/apple-puree-export/',
  },
  {
    label: 'Apple Juice Export',
    href: '/apple-juice-export/',
  },
  {
    label: 'Apple Cider Vinegar',
    href: '/apple-cider-vinegar-export/',
  },
  {
    label: 'Apple Pectin Export',
    href: '/apple-pectin-export/',
  },
  {
    label: 'Apple Pomace Export',
    href: '/apple-pomace-export/',
  },
  {
    label: 'Apple Powder Export',
    href: '/apple-powder-export/',
  },
];

export const FOOTER_COMPANY_LINKS: NavLink[] = [
  {
    label: 'About SibExport',
    href: '/about/',
  },
  {
    label: 'Business Network',
    href: '/business-network/',
  },
  {
    label: 'Export Destinations',
    href: '/export-destinations/',
  },
  {
    label: 'Export Process',
    href: '/apple-export-process/',
  },
  {
    label: 'Export Insights',
    href: '/blog/',
  },
  {
    label: 'Contact Us',
    href: '/contact/',
  },
];

export const FOOTER_PRODUCT_LINKS: NavLink[] = [
  ...FRESH_APPLE_LINKS,
  ...PROCESSED_PRODUCT_LINKS,
  {
    label: 'Apple Quality & Specifications',
    href: '/apple-quality-specifications/',
  },
  {
    label: 'Apple Packaging',
    href: '/apple-packaging/',
  },
];

export const FOOTER_SUPPORT_LINKS: NavLink[] = [
  {
    label: 'Request a Quotation',
    href: '/request-a-quotation/',
  },
  {
    label: 'Frequently Asked Questions',
    href: '/faq/',
  },
  {
    label: 'Privacy Policy',
    href: '/privacy-policy/',
  },
];

export type Breadcrumb = {
  label: string;
  href?: string;
};
