/**
 * Shared site copy: navigation, footer and link destinations.
 * Copy source: JE_Website_01_Homepage_Copy_v01 (navigation) and JE_Website_09_Footer_Copy_v01.
 */

export interface SiteLink {
    label: string;
    href: string;
    /** Sub-pages shown in a dropdown under this navigation item. */
    children?: SiteLink[];
}

export const contactEmail = 'hello@joyfuleffort.com';

/** Legal documents, policy requests and complaints, as named in the published policies. */
export const legalEmail = 'legal@joyfuleffort.com';

/** Security reports and security document requests, as named in the published policies. */
export const securityEmail = 'security@joyfuleffort.com';

/** Joyma's own website. */
export const joymaSite = 'https://joyma.co';

export function mailto(subject: string, to: string = contactEmail): string {
    return `mailto:${to}?subject=${encodeURIComponent(subject)}`;
}

/** Link destinations used across pages, so every label points to one place. */
export const routes = {
    home: '/',
    about: '/about',
    team: '/about#meet-the-team',
    projectJoyma: '/project-joyma',
    fundingAndCosts: '/project-joyma#funding-and-costs',
    faq: '/project-joyma#faq',
    joymaServices: '/project-joyma/services',
    roadmap: '/roadmap',
    trustCenter: '/trust-center',
    trustCenterProviders: '/trust-center/providers',
    trustCenterPolicies: '/trust-center/policies',
    getInvolved: '/get-involved',
    centerInquiry: '/get-involved/center-inquiry',
    inquire: '/inquire',
} as const;

export const primaryNavigation: SiteLink[] = [
    { label: 'About', href: routes.about },
    { label: 'Joyma', href: routes.projectJoyma },
    { label: 'Roadmap', href: routes.roadmap },
    { label: 'Trust Center', href: routes.trustCenter },
    { label: 'Get Involved', href: routes.getInvolved },
];

/**
 * The site's one main action for centers. Every link to the center inquiry form uses this label,
 * and it is the only link drawn as a coral button (see `isPrimaryAction`).
 */
export const centerInquiryLink: SiteLink = {
    label: 'Inquire about Joyma',
    href: routes.centerInquiry,
};

/** True for the main action, which gets the coral button; every other link is a text link. */
export function isPrimaryAction(href: string): boolean {
    return href === centerInquiryLink.href;
}

export const primaryButton: SiteLink = centerInquiryLink;

export const footer = {
    brandName: 'JOYFUL EFFORT',
    tagline: 'Technology in service of the Dharma.',
    introduction:
        'Our first project, Joyma, supports the work of Dharma centers and helps people discover teachings and communities.',
    groups: [
        {
            heading: 'Company',
            links: [
                { label: 'About Joyful Effort', href: routes.about },
                { label: 'Meet the team', href: routes.team },
                { label: 'Get involved', href: routes.getInvolved },
                { label: 'Contact us', href: routes.inquire },
            ],
        },
        {
            heading: 'Joyma',
            links: [
                { label: 'Explore Joyma', href: routes.projectJoyma },
                { label: 'Funding and costs', href: routes.fundingAndCosts },
                { label: 'Services that work with Joyma', href: routes.joymaServices },
                { label: 'Roadmap and feedback', href: routes.roadmap },
                { label: 'Frequently asked questions', href: routes.faq },
                centerInquiryLink,
                { label: 'Visit joyma.co', href: joymaSite },
            ],
        },
        {
            heading: 'Trust and information',
            // Privacy notice and Terms and Conditions are added once the approved pages exist.
            // Section labels match the Trust Center's own section bar.
            links: [
                { label: 'Trust Center', href: routes.trustCenter },
                {
                    label: 'Security & reliability',
                    href: `${routes.trustCenter}#security-and-reliability`,
                },
                {
                    label: 'Privacy & your data',
                    href: `${routes.trustCenter}#privacy-and-your-data`,
                },
                {
                    label: 'Policies & assurance',
                    href: `${routes.trustCenter}#policies-and-assurance`,
                },
                { label: 'Your region', href: `${routes.trustCenter}#your-region` },
                { label: 'Service providers', href: routes.trustCenterProviders },
                { label: 'Policies', href: routes.trustCenterPolicies },
            ],
        },
    ] satisfies { heading: string; links: SiteLink[] }[],
    contact: {
        heading: 'Contact',
        text: 'Have a question about Joyful Effort or a possible collaboration? Get in touch.',
        email: contactEmail,
    },
    copyright: '© 2026 Joyful Effort, LLC. All rights reserved.',
};
