/**
 * Trust Center copy — Paul's draft (JE_Website_05_Trust_Centre, 22 Oct 2026), with every answer
 * fact-checked item by item in the Trust Center checklist, now in joyma-core
 * `03-security-privacy-and-trust/trust-center/trust-center-todo.md` (owner: João, from 20 Dec 2026).
 * Checked against the final legal documents and approved policies on 20 Dec 2026 (joyma-core
 * `03-security-privacy-and-trust/legal/` and `policies/`). Update the checklist and this file
 * together: the page makes factual claims about hosting, providers, security and certification
 * that must stay true, and must not promise more than those documents.
 */
import { legalEmail, mailto, routes, type SiteLink, securityEmail } from './site';

export interface TrustQuestion {
    question: string;
    answer: string[];
    links?: SiteLink[];
}

export interface TrustSection {
    id: string;
    label: string;
    heading: string;
    intro: string[];
    questions: TrustQuestion[];
}

export interface TrustRegion {
    id: string;
    label: string;
    heading: string;
    paragraphs: string[];
    certification?: TrustCertification;
    documents: string;
}

export interface TrustCertification {
    text: string;
    image: { src: string; alt: string };
    link: SiteLink;
}

export interface TrustProvider {
    name: string;
    purpose: string;
    information: string;
    location: string;
}

const legalReview =
    'Our legal documents have been reviewed by our lawyers and are being agreed with our first centers. We’ll publish the Privacy Policy and the terms for practitioners when Joyma launches; centers can request the Center Terms and Data Processing Agreement now. This page explains them in plain language. Where it differs from those documents, the documents apply.';

const certificateSearch = 'https://iasme.co.uk/cyber-essentials/ncsc-certificate-search/';

const cyberEssentials: TrustCertification = {
    text: 'Joyful Effort holds Cyber Essentials certification, a cybersecurity standard established by the UK government to help organizations protect against cyber threats. It covers five core areas: firewalls, secure configuration, security updates, access control and malware protection. These safeguards provide practical security measures relevant to the centers and communities we serve worldwide, including in the UK, EU and North America.',
    image: {
        src: '/images/trust/cyber-essentials-certified.png',
        alt: 'Cyber Essentials Certified',
    },
    link: { label: 'Verify the certificate', href: certificateSearch },
};

const sameStandards =
    '<strong>Same standards everywhere.</strong> Centers here get the same protections as every other Joyma center: separate records for each center, exports, security, and prompt notice if something goes wrong.';

const storedInEu =
    '<strong>Where your data is.</strong> Your center’s information is stored in the European Union (Finland), under the EU’s data protection standards.';

const sharedDocuments =
    'Our shared documents and certifications are listed under Policies & assurance.';

const comingDocuments = `Regional documents will appear here as Joyma becomes available to centers in this region. ${sharedDocuments}`;

const dpaOnRequest = 'Center Data Processing Agreement — available on request.';

export const trustCenter = {
    heading: 'Trust Center',
    hero: {
        heading: 'Care for your work. Care for your information.',
        highlight: 'information.',
        paragraphs: [
            'Choosing software means entrusting it with part of your center’s everyday work—and the information your community shares with you. Here you can explore Joyful Effort’s approach to security, privacy and reliable service, and find the information your team needs to assess Joyma.',
        ],
        lastUpdated: 'Last updated December 20, 2026',
        notice: legalReview,
    },
    sections: [
        {
            id: 'security-and-reliability',
            label: 'Security & reliability',
            heading: 'Supporting the work you rely on',
            intro: [
                'Your team needs to understand how Joyma is protected and what happens when something goes wrong. Here you’ll find how we handle account security, hosting, continuity and recovery.',
            ],
            questions: [
                {
                    question: 'How will our accounts and information be protected?',
                    answer: [
                        '<strong>Signing in.</strong> Joyma accounts run on our own identity system, not a third-party login service. People can sign in with a password, a passkey, or their Google or Apple account, and anyone can add two-factor authentication with an authenticator app. Passwords must be at least 12 characters and are checked against lists of known breached passwords. Accounts lock after repeated failed attempts. From launch, everyone who uses a center’s admin panel must also sign in with a second factor (an authenticator app or a passkey), including people who sign in with Google or Apple.',
                        '<strong>Your center’s information stays separate.</strong> Every center’s records are kept apart at the data level, not just hidden in the screens, so one center can never see another’s information. Inside your center, you decide what each staff role can see and do.',
                        '<strong>Protecting information.</strong> All connections to Joyma are encrypted. Card details are entered directly with Stripe and never reach our systems. Only named members of our technical team can access the servers, through individual, key-protected accounts; by March 31, 2027, that access will also need a hardware-backed key or a second factor. Joyma keeps a log of the changes staff make, so centers can see who did what; each center’s log is visible only to its own staff. From launch, log entries are deleted after 365 days.',
                        '<strong>Our own administrators.</strong> From launch, the people who run Joyma for Joyful Effort can’t open a center’s admin panel or see its records. Only your center’s own staff can.',
                        '<strong>What your center looks after.</strong> You decide who on your team has access and with which role, remove people who leave, and encourage staff to turn on two-factor authentication. We look after the platform, the servers and the security of the service.',
                    ],
                },
                {
                    question: 'Where will Joyma run and our data be stored?',
                    answer: [
                        '<strong>In the European Union.</strong> Joyma runs on servers we manage at Hetzner in Helsinki, Finland. Your center’s information is stored there: the database, files people upload, search, and our sign-in system.',
                        '<strong>Fewer companies in the chain.</strong> We run the database, file storage, search and sign-in ourselves, rather than handing them to separate cloud services. That keeps the number of companies that handle your information small.',
                        '<strong>Specialist providers for specific tasks.</strong> Cloudflare protects and speeds up connections to Joyma. Resend delivers our emails from Ireland. Stripe processes card payments through your center’s own Stripe account. Practitioners who choose “Sign in with Google” or “Sign in with Apple” share their sign-in with that provider. From launch, PostHog provides analytics, loaded through Google Tag Manager, and only after someone accepts analytics cookies. Some of these providers may handle limited information outside the EU.',
                        '<strong>One region for everyone.</strong> Every center’s information is kept in the same EU region. We don’t currently offer storage in other regions.',
                    ],
                    links: [
                        { label: 'See our service providers', href: routes.trustCenterProviders },
                    ],
                },
                {
                    question: 'What happens if the service is interrupted?',
                    answer: [
                        '<strong>We watch the service.</strong> Joyma’s servers are monitored, and our technical team is alerted when something stops working.',
                        '<strong>Backups we’ve tested.</strong> Joyma’s database, uploaded files and sign-in system are backed up every night. Backups are encrypted and kept in the EU (Germany), separately from the live servers: daily copies for 30 days, monthly copies for six months and yearly copies for two years. In November 2026 we restored the whole service from backup onto a new server to prove it works, and we repeat that test every quarter.',
                        '<strong>Keeping you informed.</strong> If Joyma is interrupted, we’ll email your center’s administrators and keep you updated until it’s resolved. We give at least 48 hours’ notice of planned maintenance.',
                        '<strong>Your records are always yours.</strong> Your center can export its records at any time. If Joyma ever closes, we’ll give you advance notice and time to take your data with you.',
                        '<strong>Our commitments.</strong> We aim for 99% monthly availability for registration and center administration. Support runs Monday to Friday, 09:00–18:00 Central European Time, and from launch, critical security alerts outside those hours go to a named person. The Center Terms set out the details.',
                    ],
                },
                {
                    question: 'How will security issues be handled?',
                    answer: [
                        `<strong>Reporting a concern.</strong> If you think you’ve found a security problem in Joyma, email <a href="mailto:${securityEmail}" class="underline underline-offset-4">${securityEmail}</a>. We’ll acknowledge your report within two working days, keep you updated while we look into it, and tell you when it’s fixed. Please don’t access or change other people’s information while testing. We don’t run a paid bug bounty, but we’re grateful for every report.`,
                        '<strong>How we respond.</strong> We assess each report, fix the most serious issues first, and check the fix before closing it. We apply critical security updates to our servers and the software Joyma depends on within 14 days, and we have Joyma reviewed by independent security specialists.',
                        '<strong>If your center’s information is affected.</strong> We’ll tell your center’s administrators without undue delay, and within 48 hours where we reasonably can, explain what happened and what we’re doing about it, and help you with any notifications you need to make. Our data processing agreement sets out the details.',
                    ],
                },
            ],
        },
        {
            id: 'privacy-and-your-data',
            label: 'Privacy & your data',
            heading: 'Your community’s information matters',
            intro: [
                'Centers and practitioners should be able to understand what information is used, why it’s needed and who is responsible for it. This section explains the journey of information through Joyma in everyday language.',
                legalReview,
            ],
            questions: [
                {
                    question: 'What information will Joyma collect and why?',
                    answer: [
                        '<strong>Your Joyma account.</strong> To create an account we need your name and email. You can add a profile picture and choose your language and time zone. We keep records of sign-ins, including IP address and browser, for 30 days to protect your account. Your password is held only by our sign-in system. Joyma accounts are for adults aged 18 and over.',
                        '<strong>When you join activities at a center.</strong> Your center sees the details it needs to welcome you: your name and contact details, the events, courses or memberships you sign up for, whether you attend online or in person, seating preferences, and what you’ve paid. Phone number, date of birth, gender and address are optional, and only shared with the center you register with. You can also register family members or others.',
                        '<strong>Payments.</strong> Card details are entered directly with Stripe and never reach Joyma. If you choose to save a card, it’s saved by Stripe in your center’s Stripe account. Joyma only shows which card it is, such as “Visa ending 4242”, so you can pick it next time.',
                        '<strong>Information that needs extra care.</strong> Taking part in a Buddhist center’s activities can reveal something about your beliefs. We treat it as sensitive information: each center’s records are kept separate, and centers can’t see each other’s records. Joyma doesn’t ask for health or dietary information.',
                        '<strong>Analytics, only with your consent.</strong> If you accept analytics, we use PostHog to see which pages and features are used, so we can improve Joyma. It receives a pseudonymous ID rather than your name, email or phone number, doesn’t record what you type into forms, and doesn’t show which centers a practitioner uses. Google Tag Manager, which loads PostHog, also loads only after you accept, and receives your IP address and browser details. You can change your choice at any time under “Privacy choices”; if you withdraw, we delete the analytics linked to your browser.',
                        '<strong>What we don’t do.</strong> We don’t sell your information or show you ads.',
                    ],
                },
                {
                    question: 'Who is responsible for our community’s data?',
                    answer: [
                        'Responsibility follows who decides how the information is used.',
                        '<strong>Your center</strong> is responsible for the information it gathers for its own activities: registrations, attendance, courses, memberships and payments. Joyful Effort handles that information only to run Joyma for you, under a data processing agreement. You can export your registrations at any time, and ask us for anything else.',
                        '<strong>Joyful Effort</strong> is responsible for each practitioner’s Joyma account, which they keep across every center they visit, and for keeping the platform secure. Our Privacy Policy explains that use. Centers can’t see each other’s records, and we use your center’s records only to run Joyma for you.',
                        '<strong>Card payments</strong> are handled by Stripe, through your center’s own Stripe account and under Stripe’s own terms.',
                        '<strong>Service providers</strong> help us run Joyma, such as hosting and email delivery. Each one handles only what its service needs.',
                        'Centers can request our Center Terms and data processing agreement. We’ll publish the Privacy Policy when Joyma launches.',
                    ],
                    links: [
                        { label: 'See our service providers', href: routes.trustCenterProviders },
                        {
                            label: 'Request the data processing agreement',
                            href: mailto('Center Data Processing Agreement', legalEmail),
                        },
                    ],
                },
                {
                    question: 'Can we access, export or delete our data?',
                    answer: [
                        '<strong>Exporting your center’s records.</strong> Your staff can export registrations, with each participant’s details and attendance, from Joyma at any time. If you need anything else, such as membership or payment records, ask us and we’ll provide it.',
                        '<strong>If your center leaves Joyma.</strong> You have 90 days after your agreement ends to retrieve your records, including one export we prepare for you within 10 business days of your request. We then delete your center’s information within 30 days, and from backups as they expire, except what we must keep by law, such as our invoices to your center.',
                        '<strong>Practitioners’ own accounts.</strong> Anyone can see their details and registrations in their Joyma account, and can delete their account themselves from their settings; we then delete it within 30 days. From launch, if an account has had no activity for 24 months, we email a reminder and close it 30 days later if there’s no reply. Deleting an account doesn’t delete the records a center keeps about its own activities, such as past registrations; those are the center’s to manage. To get a copy of their information or ask for anything else, practitioners can contact the center or us.',
                    ],
                },
                {
                    question: 'Which partners can access information?',
                    answer: [
                        'Joyma uses a small number of service providers. We run the database, file storage, search and sign-in ourselves, so fewer companies handle your information. Each provider handles only what its service needs, under data processing terms with us. Where a provider is outside the UK and EU, we use the safeguards the law requires, such as the EU–US Data Privacy Framework or the EU Standard Contractual Clauses.',
                        '<strong>Changes.</strong> We’ll tell centers before we add or replace a provider that handles their information. Your center can object within 30 days, as set out in our data processing agreement.',
                    ],
                    links: [
                        { label: 'See our service providers', href: routes.trustCenterProviders },
                    ],
                },
                {
                    question: 'How does AI fit into Joyma?',
                    answer: [
                        '<strong>Joyma does not currently use AI.</strong> Future AI integrations are on our roadmap, with ethics, safety and privacy guiding their development. Before introducing any AI features, we’ll explain how they work and update all relevant policies.',
                        'We will never use your center’s information or practitioners’ personal data to train AI models, or allow our AI providers to do so.',
                    ],
                },
            ],
        },
        {
            id: 'policies-and-assurance',
            label: 'Policies & assurance',
            heading: 'Information you can look into',
            intro: [
                'Clear explanations need supporting documents. This is where your team can review the terms, policies and evidence relevant to Joyma.',
                'We only list assessments and certifications that have been completed, with their scope and dates. Planned work is shown separately.',
                legalReview,
            ],
            questions: [
                {
                    question: 'Privacy notices & data processing terms',
                    answer: [
                        '<strong>Joyma Privacy Policy.</strong> How Joyful Effort handles practitioners’ Joyma accounts, analytics and cookies. <em>Published when Joyma launches.</em>',
                        '<strong>Center Data Processing Agreement.</strong> How Joyful Effort handles the information your center collects, on your behalf, including our security measures and service providers. <em>Available on request.</em>',
                    ],
                    links: [
                        {
                            label: 'Request the data processing agreement',
                            href: mailto('Center Data Processing Agreement', legalEmail),
                        },
                    ],
                },
                {
                    question: 'Terms and Conditions',
                    answer: [
                        '<strong>Terms for practitioners.</strong> Using a Joyma account to find and join activities at participating centers. <em>Published when Joyma launches.</em>',
                        '<strong>Center Terms.</strong> The agreement between your center and Joyful Effort for using Joyma. <em>Available on request.</em>',
                    ],
                    links: [
                        {
                            label: 'Request the Center Terms',
                            href: mailto('Center Terms', legalEmail),
                        },
                    ],
                },
                {
                    question: 'Security & service policies',
                    answer: [
                        'We describe our security measures in plain language on this page, and our written security, incident response and business continuity policies were approved in December 2026. Centers assessing Joyma can request our security measures document, a summary of our latest independent security review, and answers to their security questionnaire. Detailed reports are shared under a confidentiality agreement.',
                    ],
                    links: [
                        {
                            label: 'Request security information',
                            href: mailto('Security information request', securityEmail),
                        },
                    ],
                },
                {
                    question: 'Joyful Effort policies',
                    answer: [
                        'Our policies set out how we work with centers, practitioners and partners. Some are published in full; others are available to centers and partners on request.',
                    ],
                    links: [{ label: 'See our policies', href: routes.trustCenterPolicies }],
                },
                {
                    question: 'Certifications, audits & supporting evidence',
                    answer: [
                        '<strong>Cyber Essentials — Certified.</strong> Joyful Effort is certified under Cyber Essentials, the UK government-backed scheme for protection against common cyber attacks. The certification covers our whole organization, including the servers and cloud services that run Joyma. Certified October 20, 2026 · Renewal due October 20, 2027 · Certification body: Unity Metrix (IASME) · Certificate number 1a519dc5-fc19-416b-9680-4baf85188b41.',
                        'Cyber Essentials confirms that five baseline controls are in place: firewalls, secure configuration, access control, malware protection and security updates. It is an independently reviewed self-assessment. It is not an audit of Joyma’s features or a penetration test.',
                        '<strong>Independent security review — September 2026.</strong> Ciberseguridad720, an independent cybersecurity firm we commissioned, tested Joyma’s sign-in, account and server security. They retested on November 24–25, 2026 and confirmed that all five findings are fixed, with nothing new found. One informational point, that the sign-in screen shows whether an email address already has an account, is a deliberate choice we’ll review after launch. A summary of the review is available on request.',
                        '<strong>Planned.</strong> We plan to consider Cyber Essentials Plus, which adds hands-on testing by an external assessor, in 2027. We’ll list it here only once it’s completed.',
                    ],
                    links: [
                        { label: 'Verify the certificate', href: certificateSearch },
                        {
                            label: 'Request a copy of the certificate',
                            href: mailto('Cyber Essentials certificate', securityEmail),
                        },
                        {
                            label: 'Request the review summary',
                            href: mailto('Security review summary', securityEmail),
                        },
                    ],
                },
            ],
        },
        {
            // API copy describes the approach agreed in the 26 Nov 2026 "Joyma API" meeting and what the
            // API code on joyma `development` exposes. The API is still being reworked, so keep this at the
            // level of approach: no endpoint list, rate-limit figures, timelines or change-notice period
            // until they're agreed. Add the widget, WordPress plugin and single sign-on only once decided.
            id: 'developers-and-website-administrators',
            label: 'Developers & website admins',
            heading: 'For the people who look after your center’s website',
            intro: [
                'If you build or look after a website for a center that uses Joyma, this section is for you. It brings together the technical information you need, and we’ll add to it as Joyma develops.',
            ],
            questions: [
                {
                    question: 'How will our website connect to Joyma?',
                    answer: [
                        'Joyma is in development, and so is the way center websites connect to it. This is the approach we’re building:',
                        '<strong>Your events on your website.</strong> Your website can show your center’s events using information it takes from Joyma through the Joyma API.',
                        '<strong>Booking and payment on Joyma.</strong> When someone books, they complete their booking and payment on Joyma, then return to a thank-you page on your website. Memberships work the same way.',
                        '<strong>Accounts stay in Joyma.</strong> People’s accounts are held in Joyma, so a “members login” link on your website takes them to Joyma to sign in.',
                    ],
                    links: [
                        {
                            label: 'Contact us about your website',
                            href: mailto('Developer and website question'),
                        },
                    ],
                },
                {
                    question: 'What information does the Joyma API share?',
                    answer: [
                        'The API shares information about your center’s activities: events, sessions and dates, booking options, teachers, venues, categories, tags and levels. It includes events you haven’t published yet, so your website decides what to show.',
                        'The API doesn’t share information about the people who register.',
                    ],
                },
                {
                    question: 'Access, testing and documentation',
                    answer: [
                        '<strong>Your center’s own key.</strong> Access to the API uses a key issued for your center, which can be revoked if it’s no longer needed. Keep the key on your website’s server, not in pages people can view. Use of the API is rate-limited to keep the service reliable for every center.',
                        '<strong>Testing before you go live.</strong> You build and test against a test copy of Joyma, with Stripe in test mode, so no real money moves and your center’s live Stripe account isn’t touched.',
                        '<strong>Documentation.</strong> We share API documentation directly with the developers working on a center’s website. Ask us and we’ll send what’s available.',
                    ],
                    links: [
                        {
                            label: 'Request the API documentation',
                            href: mailto('Joyma API documentation request'),
                        },
                    ],
                },
                {
                    question: 'Payments and Stripe',
                    answer: [
                        '<strong>Your center’s own Stripe account.</strong> Joyma processes card payments through the center’s own Stripe account, under Stripe’s own terms.',
                        '<strong>Card details.</strong> People enter card details directly with Stripe, so they never reach Joyma’s systems.',
                    ],
                    links: [
                        { label: 'See our service providers', href: routes.trustCenterProviders },
                    ],
                },
                {
                    question: 'Hosting, security and technical documents',
                    answer: [
                        '<strong>Hosting.</strong> Joyma runs on servers we manage at Hetzner in Helsinki, Finland. Cloudflare protects and speeds up connections, and all connections to Joyma are encrypted.',
                        '<strong>Technical documents.</strong> Our security measures document, a summary of our latest independent security review, and answers to security questionnaires are available on request.',
                    ],
                    links: [
                        {
                            label: 'Request security information',
                            href: mailto('Security information request', securityEmail),
                        },
                    ],
                },
                {
                    question: 'Reporting a security issue',
                    answer: [
                        `If you think you’ve found a security problem in Joyma, email <a href="mailto:${securityEmail}" class="underline underline-offset-4">${securityEmail}</a>. We’ll acknowledge your report within two working days. Please don’t access or change other people’s information while testing.`,
                        'Our contact details for security reports are also published in machine-readable form at <a href="/.well-known/security.txt" class="underline underline-offset-4">/.well-known/security.txt</a>.',
                    ],
                },
            ],
        },
    ] satisfies TrustSection[],
    regions: {
        id: 'your-region',
        label: 'Your region',
        heading: 'A shared approach. Relevant local information.',
        intro: 'The foundations above apply across the platform. This section explains any regional differences your center needs to consider.',
        selectorLabel: 'Choose your region',
        documentsHeading: 'Regional documents & supporting information',
        items: [
            {
                id: 'uk',
                label: 'United Kingdom',
                heading: 'United Kingdom',
                paragraphs: [
                    '<strong>Law.</strong> For centers in the UK, Joyma is designed to support your obligations under UK GDPR and the Data Protection Act 2018. Your center remains the controller for its own records, and Joyful Effort processes them for you under our data processing agreement.',
                    '<strong>Where your data is.</strong> Your center’s information is stored in the European Union (Finland). The UK recognizes the EU as providing adequate protection, so no extra safeguards are needed for storage there.',
                    '<strong>Access from outside the UK and EU.</strong> Joyful Effort is based in the United States, and some of our providers operate outside the UK and EU. Our technical team works from the EU. Where your information can be accessed from outside the UK and EU, we use the transfer safeguards UK law requires: the UK International Data Transfer Agreement for your center’s records, and the Data Privacy Framework’s UK Extension or the UK Addendum to the Standard Contractual Clauses for our providers.',
                ],
                certification: cyberEssentials,
                documents: `Center Data Processing Agreement, including UK transfer terms — available on request. Cyber Essentials certificate — verify under Policies & assurance. ${sharedDocuments}`,
            },
            {
                id: 'eu',
                label: 'EU / EEA',
                heading: 'European Union / EEA',
                paragraphs: [
                    '<strong>Law.</strong> For centers in the EU and EEA, Joyma is designed to support your obligations under the GDPR and your country’s data protection law. Your center remains the controller for its own records, and Joyful Effort processes them for you under our data processing agreement.',
                    '<strong>Where your data is.</strong> Your center’s information is stored in the European Union (Finland), and our technical team works from within the EU.',
                    '<strong>Access from outside the EU.</strong> Joyful Effort is based in the United States, and some of our providers operate outside the EU. Where your information can be accessed from there, we use the safeguards the GDPR requires, such as the EU–US Data Privacy Framework or the EU Standard Contractual Clauses.',
                    '<strong>Language.</strong> Joyma is available in English and French.',
                ],
                certification: cyberEssentials,
                documents: `Center Data Processing Agreement, including EU transfer terms — available on request. ${sharedDocuments}`,
            },
            {
                id: 'us',
                label: 'United States',
                heading: 'United States',
                paragraphs: [
                    sameStandards,
                    storedInEu,
                    '<strong>US privacy laws.</strong> Privacy law in the US varies by state. Joyma is designed to support centers’ obligations under applicable state privacy and breach notification laws; we’re confirming the details with our lawyers.',
                ],
                documents: `${dpaOnRequest} ${sharedDocuments}`,
            },
            {
                id: 'canada',
                label: 'Canada',
                heading: 'Canada',
                paragraphs: [
                    sameStandards,
                    storedInEu,
                    '<strong>Canadian privacy law.</strong> We’re preparing information on PIPEDA and provincial laws, including Quebec’s Law 25. If your center is in Canada, talk to us and we’ll share what we have so far.',
                ],
                documents: comingDocuments,
            },
            {
                id: 'australia-new-zealand',
                label: 'Australia & New Zealand',
                heading: 'Australia & New Zealand',
                paragraphs: [
                    sameStandards,
                    storedInEu,
                    '<strong>Australia.</strong> We’re preparing information on the Privacy Act 1988 and the Australian Privacy Principles, including cross-border disclosure and the Notifiable Data Breaches scheme.',
                    '<strong>New Zealand.</strong> We’re preparing information on the Privacy Act 2020, including its rules on sending information overseas and notifying privacy breaches.',
                    'If your center is in Australia or New Zealand, talk to us and we’ll share what we have so far.',
                ],
                documents: comingDocuments,
            },
            {
                id: 'asia-pacific',
                label: 'Asia Pacific',
                heading: 'Asia Pacific',
                paragraphs: [
                    sameStandards,
                    storedInEu,
                    '<strong>Local privacy law.</strong> Privacy laws differ from country to country across the region. We’ll add country-specific information as Joyma becomes available to centers there. If your center is in Asia Pacific, talk to us about your country’s requirements.',
                ],
                documents: comingDocuments,
            },
        ] satisfies TrustRegion[],
    },
    contact: {
        heading: 'What does your center need to know?',
        text: 'Need more details? We’d love to hear from you.',
        link: { label: 'Ask us about Joyma', href: mailto('Trust Center question') },
    },
    providers: {
        heading: 'Service providers',
        lastUpdated: 'Last updated December 20, 2026',
        intro: [
            'These are the companies that can handle information, what they do for us and where. They’re listed in two parts: the providers that help run Joyma, and the tools our own team uses to run Joyful Effort.',
        ],
        columns: {
            name: 'Provider',
            information: 'Information it handles',
            location: 'Where',
        },
        joyma: {
            id: 'joyma',
            heading: 'Joyma',
            intro: [
                'These providers help run Joyma and can handle information from it. We run the database, file storage, search and sign-in ourselves on our own servers, so they aren’t separate companies here.',
                'We’ll tell centers before we add or replace a provider that handles their information.',
            ],
            purposeColumn: 'What it does for Joyma',
            items: [
                {
                    name: 'Hetzner (Hetzner Online GmbH)',
                    purpose:
                        'Hosts our servers (the app, database, files, search and sign-in system) and our encrypted backups',
                    information: 'Everything stored in Joyma',
                    location: 'Helsinki, Finland (EU); backups in Falkenstein, Germany (EU)',
                },
                {
                    name: 'MetaProvide',
                    purpose:
                        'Builds and runs Joyma for us: development, server operations, monitoring and technical support',
                    information:
                        'Access to Joyma’s data when needed for support or fixing problems; server logs including IP addresses',
                    location: 'Sweden (EU); monitoring server in Germany (EU)',
                },
                {
                    name: 'Cloudflare',
                    purpose: 'Protects and speeds up connections to Joyma',
                    information: 'Connection details such as IP addresses and the pages requested',
                    location: 'Global network',
                },
                {
                    name: 'Resend',
                    purpose: 'Sends Joyma’s emails, such as confirmations and reminders',
                    information: 'Recipient name and email address, and the content of each email',
                    location: 'Sends from Ireland (EU); logs and email metadata stored in the US',
                },
                {
                    name: 'PostHog',
                    purpose:
                        'Product analytics, from launch: shows us which pages and features are used, so we can improve Joyma. Runs only after someone accepts analytics cookies',
                    information:
                        'A pseudonymous or random ID, and the pages and actions used. No names, email addresses or phone numbers, nothing typed into forms, and nothing showing which centers a practitioner uses; session replay is off',
                    location:
                        'PostHog EU Cloud (Frankfurt, Germany); PostHog staff in the US may access it to provide support',
                },
                {
                    name: 'Google Tag Manager',
                    purpose:
                        'Loads PostHog on Joyma’s pages, from launch, and only after someone accepts analytics. Sets no cookies and collects no analytics data itself',
                    information: 'IP address and browser details when it loads',
                    location:
                        'Google LLC (United States) and other countries where Google operates, under Google’s data processing terms and the Data Privacy Framework',
                },
                {
                    name: 'Ciberseguridad720',
                    purpose: 'Independent security testing of Joyma, which we commission',
                    information:
                        'What they can see while testing Joyma’s sign-in, account and server security',
                    location: 'Spain (EU)',
                },
            ] satisfies TrustProvider[],
            separateHeading: 'Separate from our providers',
            separate: [
                '<strong>Stripe</strong> processes card payments through your center’s own Stripe account, under Stripe’s own terms. It isn’t our provider; your center has its own relationship with Stripe.',
                '<strong>Google and Apple sign-in</strong> are used only if a practitioner chooses “Sign in with Google” or “Sign in with Apple”. The provider then confirms who they are to Joyma.',
            ],
        },
        // Joyful Effort's own team tools, not part of Joyma. Slack and Claude locations: confirm against
        // our plans before merging (both default to the US).
        joyfulEffort: {
            id: 'joyful-effort',
            heading: 'Joyful Effort',
            intro: [
                'These are the companies and tools that help us run Joyful Effort: email, team conversations, everyday work, and strategy, design and marketing. They aren’t part of how Joyma runs and don’t hold Joyma’s records, but they can handle information people send us or that our team works with.',
            ],
            purposeColumn: 'What we use it for',
            items: [
                {
                    name: 'Google Workspace',
                    purpose:
                        'Joyful Effort’s email inbox, for questions and requests sent to us. Not used by Joyma itself',
                    information: 'Whatever people include when they email us',
                    location: 'United States and other countries',
                },
                {
                    name: 'Slack',
                    purpose: 'Our team’s conversations and coordination. Not used by Joyma itself',
                    information: 'Whatever our team includes in messages and shared files',
                    location: 'United States',
                },
                {
                    name: 'Claude (Anthropic)',
                    purpose:
                        'An AI assistant our team uses for writing, research and everyday work. Not used by Joyma itself',
                    information:
                        'Whatever our team includes when using it, such as emails and documents. Under our plan, Anthropic doesn’t use this to train its models',
                    location: 'United States',
                },
                {
                    name: 'Mindful Design',
                    purpose:
                        'Helps us with strategy, design and marketing, including our newsletters, under an agreement that covers handling personal information',
                    information:
                        'Contact details on our newsletter and marketing lists; our shared files and team conversations; test accounts on Joyma’s test copy',
                    location: 'Global (an international agency with freelancers around the world)',
                },
                {
                    name: 'Xero',
                    purpose: 'Our accounting software. Not used by Joyma itself',
                    information:
                        'Our financial records, including contact and payment details for the people and organizations we pay or invoice',
                    location: 'United States',
                },
                {
                    name: 'J&O Law',
                    purpose: 'Our lawyers, who advise on our legal documents',
                    information: 'Legal documents and the emails we send them',
                    location: 'United States',
                },
                {
                    name: 'FoundersIQ',
                    purpose: 'Our accounting advisers, on a consultancy basis',
                    information:
                        'Our financial records and transactions in Xero, which include the names of people and organizations we pay',
                    location: 'United States',
                },
                {
                    name: 'Independent UX consultant',
                    purpose:
                        'Helps us design how centers use Joyma, especially the admin experience',
                    information:
                        'Our shared files and team conversations; test accounts on Joyma’s test copy',
                    location: 'United States',
                },
            ] satisfies TrustProvider[],
        },
        backLink: { label: 'Back to the Trust Center', href: routes.trustCenter },
    },
    policies: {
        heading: 'Policies',
        intro: [
            'These policies set out how Joyful Effort works: how we treat people, look after information and respond when something goes wrong. Some are published here in full, and others are shared with centers and partners on request.',
        ],
        published: {
            id: 'published-policies',
            heading: 'Published policies',
        },
        onRequest: {
            id: 'available-on-request',
            heading: 'Available on request',
            email: legalEmail,
            /** Shown before and after the email address, which is a link. */
            requestBefore: 'Centers and partners can request any of these policies by emailing ',
            requestAfter: '.',
            items: [
                {
                    name: 'Business Continuity and Disaster Recovery Policy',
                    description: 'How we keep Joyma running and recover from disruption.',
                },
                {
                    name: 'Information Security and Incident Response Policy',
                    description: 'How we protect data and respond to incidents.',
                },
                {
                    name: 'Anti-Money Laundering Policy',
                    description: 'How we guard against financial crime.',
                },
                {
                    name: 'Sanctions Compliance Policy',
                    description: 'How we meet US, UK and EU sanctions rules.',
                },
                {
                    name: 'Contractor Engagement and Classification Policy',
                    description: 'How we work with and pay contractors.',
                },
            ],
        },
        indexLink: { label: 'All policies', href: routes.trustCenterPolicies },
        backLink: { label: 'Back to the Trust Center', href: routes.trustCenter },
    },
};
