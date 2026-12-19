import LegalPage from '../components/LegalPage'
import { APP_URL, EMAIL, FOUNDER_EMAIL, PHONE, POSTAL_ADDRESS, SECURITY_EMAIL } from '../site'

// Ported from the prior brand's security & disclosure page. Only the business
// name, domains, and contact addresses changed; the scope, subprocessor list and
// data-handling practices carried over as-is.
// Rechecked 2026-12-08 against the app's code, its live response headers and
// Supabase's security page. Claims that could not be confirmed were removed or
// narrowed (data handling, retention, encryption in transit, access controls).
// Do not add a claim here without checking it against the app first.
const SECTIONS = [
  {
    heading: '1. Reporting a vulnerability',
    content: [
      {
        type: 'p',
        text: `If you believe you have found a security issue in our app, website, or any connected integration, please email ${SECURITY_EMAIL} with a description of the issue and steps to reproduce. The address forwards directly to the founder.`,
      },
    ],
  },
  {
    heading: '2. What to expect from us',
    content: [
      {
        type: 'ul',
        items: [
          'Initial acknowledgement within 5 business days of receiving your report.',
          'An assessment within 10 business days covering severity, expected fix timeline, and any clarifying questions.',
          'A fix and verification for confirmed issues; we will coordinate public disclosure timing with you if applicable.',
          'Public acknowledgement of your contribution on this page if you would like it; otherwise we will respect any request to remain anonymous.',
        ],
      },
      {
        type: 'p',
        text: 'We do not currently run a paid bug-bounty program, but we are happy to acknowledge researchers who report issues in good faith.',
      },
    ],
  },
  {
    heading: '3. Scope',
    content: [
      { type: 'p', text: 'The following are in scope for vulnerability disclosure:' },
      {
        type: 'ul',
        items: [
          `The app at https://${APP_URL} and its API endpoints`,
          'The marketing site at https://yuiops.com',
          'OAuth integration code (QuickBooks, HubSpot, Square, Jobber, Gusto, and any future connectors)',
          'Webhook handlers and write-back endpoints',
        ],
      },
      {
        type: 'p',
        text: 'Issues on the platforms we integrate with (QuickBooks, HubSpot, Square, etc.) should be reported to those vendors directly. We will help coordinate where appropriate.',
      },
    ],
  },
  {
    heading: '4. Builds outside the app',
    content: [
      {
        type: 'p',
        text: 'Workflows we build outside the app run on accounts in your name, billed to you directly. Assessments need no logins: we review your software with you, on your screen. When an engagement ends, we remove our access.',
      },
    ],
  },
  {
    heading: '5. Out of scope',
    content: [
      {
        type: 'p',
        text: 'The following are explicitly out of scope and we ask that you do not test them:',
      },
      {
        type: 'ul',
        items: [
          'Denial-of-service or volumetric testing of any kind',
          'Social engineering of staff, customers, or third-party vendors',
          'Physical attacks on our infrastructure or premises',
          'Brute-forcing login credentials or rate-limit testing',
          'Reports based purely on missing headers without a concrete impact',
          'Self-XSS, clickjacking on pages with no sensitive action, or vulnerabilities requiring physical access to an unlocked device',
          'Accessing, downloading, modifying, or deleting data belonging to anyone other than yourself or a test account you control',
        ],
      },
    ],
  },
  {
    heading: '6. Safe harbor',
    content: [
      {
        type: 'p',
        text: 'If you make a good-faith effort to comply with this policy (you stay in scope, you do not exfiltrate data, you do not disrupt service, and you give us a reasonable window to respond before public disclosure), we will not pursue legal action, regulatory complaints, or DMCA claims against you for your research.',
      },
      {
        type: 'p',
        text: 'We cannot grant safe harbor on behalf of third parties (the platforms our app integrates with). If your research touches their systems, please follow their published disclosure programs.',
      },
    ],
  },
  {
    heading: '7. Subprocessors',
    content: [
      {
        type: 'p',
        text: 'We use the following third-party services to operate the product. Each is named here in the spirit of transparency and to support customer due-diligence requests.',
      },
      {
        type: 'table',
        head: ['Service', 'Purpose'],
        rows: [
          ['Netlify', 'Application hosting, CDN, edge functions, forms'],
          ['Supabase', 'Managed Postgres database, authentication, file storage'],
          ['Anthropic', 'Claude language model for the agent and the site diagnostics'],
          ['Stripe', 'Subscription billing and payment processing'],
          ['Resend', 'Transactional email (invitations, notifications)'],
          [
            'Sentry',
            'Application error monitoring (with sensitive headers and OAuth-shaped query parameters scrubbed before transmission)',
          ],
          ['Google Analytics', 'Website traffic analytics for the marketing site (see our Privacy Policy)'],
          ['Google Workspace', 'Operational email (hello@, daniel@, security@)'],
          ['Intuit (QuickBooks)', 'Customer-authorized accounting data access via OAuth'],
          ['HubSpot', 'Customer-authorized CRM data access via OAuth'],
          ['Square', 'Customer-authorized sales data access via OAuth'],
          ['Jobber', 'Customer-authorized field-service jobs data access via OAuth'],
          ['Gusto', 'Customer-authorized payroll data access via OAuth'],
        ],
      },
      {
        type: 'p',
        text: 'Customer-authorized integrations are accessed only with the explicit consent of the customer, who can revoke access at any time from within the app or from the connected platform’s own settings.',
      },
    ],
  },
  {
    heading: '8. Data handling for connected platforms',
    content: [
      {
        type: 'p',
        text: 'When you connect a platform like QuickBooks, HubSpot, or Square to the app:',
      },
      {
        type: 'ul',
        items: [
          'OAuth tokens are encrypted at rest using AES-256-GCM with a key held outside the database, so a stolen database alone does not yield usable credentials.',
          'Error reports sent to our monitoring system have Authorization headers, cookies, and OAuth-shaped query parameters replaced with [Filtered] before transmission.',
          'Customer data is fetched on demand and cached only briefly (up to four hours) to reduce upstream API load.',
          // Only QuickBooks runs the full cleanup on disconnect in the app today;
          // the other four only mark the connection revoked, and their 30-day
          // deletion is manual until the app's automatic cleanup ships.
          'Disconnecting QuickBooks removes its data at the time of disconnect: we revoke the token with Intuit, clear the stored tokens and cached values, and strip QuickBooks figures from prior chat history. Disconnecting HubSpot, Gusto, Jobber or Square ends the connection right away, and that platform’s stored tokens and cached data are deleted within 30 days.',
        ],
      },
    ],
  },
  {
    heading: '9. Data retention & deletion',
    content: [
      {
        type: 'p',
        text: `Customer chat history, business profile, and team membership data are retained for the duration of the customer’s account. Customers may request account deletion at any time by emailing ${EMAIL}; we honor deletion requests within 30 days.`,
      },
      {
        type: 'p',
        text: 'Connection-related data tied to a third-party integration (OAuth tokens, cached API responses, platform-derived report blocks in chat) is removed within 30 days of disconnection. For QuickBooks, this happens at the time of disconnect.',
      },
    ],
  },
  {
    heading: '10. Encryption in transit',
    content: [
      {
        type: 'p',
        text: 'Traffic to the app, this website, and our database provider is encrypted with TLS. This website redirects all HTTP requests to HTTPS, and both the app and this website send an HTTP Strict Transport Security header.',
      },
    ],
  },
  {
    heading: '11. Encryption at rest',
    content: [
      {
        type: 'p',
        text: 'The managed Postgres database operated by Supabase is encrypted at rest using their platform-default disk encryption. On top of that, OAuth access and refresh tokens are encrypted application-side using AES-256-GCM before being persisted; the encryption key is held only in environment configuration on Netlify and is never written to the database.',
      },
    ],
  },
  {
    heading: '12. Access controls',
    content: [
      {
        type: 'p',
        text: `Our database, hosting, and source code accounts have multi-factor authentication turned on. Access to production data is limited to the founder (${FOUNDER_EMAIL}) and is used only for support, incident response, and platform maintenance.`,
      },
    ],
  },
  {
    heading: '13. Updates to this policy',
    content: [
      {
        type: 'p',
        text: 'We may update this page from time to time. Material changes will be reflected in the “Last updated” date above.',
      },
    ],
  },
  {
    heading: '14. Questions',
    content: [
      {
        type: 'ul',
        items: [
          `Security reports: ${SECURITY_EMAIL}`,
          `General contact: ${EMAIL}`,
          `Phone: ${PHONE}`,
        ],
      },
      { type: 'address', lines: POSTAL_ADDRESS },
    ],
  },
]

export default function SecurityPage() {
  return (
    <LegalPage
      testId="security-page"
      title="Security & vulnerability disclosure"
      metaTitle="Security & vulnerability disclosure | Yui"
      description="How to report a security issue to Yui, what to expect, the subprocessors we rely on, and how we handle data on connected platforms."
      path="/security"
      updated="December 2026"
      intro="We take the security of Yui seriously. This page covers how to report a security issue, what to expect when you do, the third-party services we rely on to deliver the product, and how we handle customer data on connected platforms."
      sections={SECTIONS}
    />
  )
}
