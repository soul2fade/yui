// Single source of truth for the handful of facts that appear in more than one
// place. Change them here, not in the components.

export const EMAIL = 'hello@yuiops.com'
export const SECURITY_EMAIL = 'security@yuiops.com'
export const FOUNDER_EMAIL = 'daniel@yuiops.com'
export const LOCATION = 'Sacramento, CA'

// Legal-page facts. These carried over from the prior brand's reviewed policies
// and describe the same operating entity. Confirm each before launch.
//
// Daniel's call, 2026-11-09: 916-775-7717 is retired. PHONE is now the Twilio
// number, which is the A2P 10DLC-registered texting number and the cold-call
// caller ID, so the Privacy page's "text STOP to" line points at the number
// that actually sends texts. Do not put a personal cell here: the legal pages
// publish PHONE as the SMS program number.
export const PHONE = '916-619-0193'
export const PHONE_HREF = 'tel:+19166190193'
export const ENTITY = 'Man Up Mentality Project LLC'
export const POSTAL_ADDRESS = [
  'Yui',
  'Daniel Zimmer',
  '5960 South Land Park Dr #608',
  'Sacramento, CA 95822',
]
export const APP_URL = 'app.thebenchcoo.com'

// Fit-call destination. External URLs are fine here: <BookingLink> renders an
// anchor for them and a router link for internal paths. Swap this one constant
// and every CTA on the site follows.
export const BOOKING_HREF = 'https://cal.com/yuiops/fit-call'

// Paid booking for the remote Ops Assessment. The Cal.com event takes the
// $1,500 through Stripe at booking and requires the view-only access agreement,
// so this link skips the fit call on purpose. The card that uses it offers the
// fit call alongside for anyone not ready to pay.
export const REMOTE_ASSESSMENT_HREF = 'https://cal.com/yuiops/remote-ops-assessment'

export const NAV_LINKS = [
  { label: 'Services', href: '/#services' },
  { label: 'How it works', href: '/#how-it-works' },
  { label: 'Work', href: '/#work' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'About', href: '/about' },
]

// Credentials, shown on the homepage About section, the About page and the
// footer. Two rules for anything added here.
//
// 1. Use the credential's own title, not a paraphrase. The Google one is a
//    "Professional Certificate" from Google Career Certificates, delivered via
//    Coursera. It is not a "professional certification" and the certificate's
//    own fine print says so, so it must not be written that way.
// 2. `verify` is the issuer's public verification page and nothing else. If a
//    credential has no public verification URL, leave the field out rather than
//    linking somewhere that merely looks official.
//
// Do not add a Claude Partner Network or Anthropic partnership line here. As of
// 2026-09-25 the application has cleared initial review only, the status is "on
// the path to partnership" rather than membership, and the programme's own
// email asks applicants to hold off on any public announcement of partnership
// until they are told otherwise. It goes back on the site when Anthropic says
// so in writing, and not before.
export const CREDENTIALS = [
  // Daniel's call, 2026-11-03: the degree leads, with no school named. A degree
  // has no public verification page, so `verify` and `issuer` stay out (rule 2).
  {
    name: 'M.S. in Finance',
    short: 'M.S. in Finance',
  },
  {
    // Daniel's call, 2026-09-25: the line reads "Google AI Professional", not
    // "Google AI Professional Certificate", which is the credential's full
    // issued title. Naming the issuer and keeping the verify link is what holds
    // this honest, because a reader who clicks sees exactly what it is. Do not
    // drop `issuer` or `verify` from this entry.
    name: 'Google AI Professional',
    issuer: 'Google Career Certificates',
    short: 'Google AI Professional',
    verify: 'https://coursera.org/verify/professional-cert/E9VPWGEXULZ9',
  },
]

// Reference from Daniel's athletic director, shown on the homepage About section
// and the About page. Rules for this block:
//
// 1. The quote is verbatim, as Scott Sorgea supplied it on 2026-11-24. Do not
//    trim, reorder or "tighten" it. A shortened quote is a different statement
//    than the one he gave. If it ever needs to be shorter, ask him for a short
//    version.
// 2. The attribution is the one he signed: "Jessup University" is the school's
//    public name since its 2023 rebrand (its legal name is still William Jessup
//    University, which is why STATS below uses the long form).
// 3. It lives in the About section on purpose. It describes Daniel's work as an
//    employee of the university, not a Yui engagement, so it must not be framed
//    as a client testimonial.
export const TESTIMONIAL = {
  quote:
    'Daniel took a fragmented budget and reporting process, spread across multiple disconnected systems, and transformed it into a streamlined, integrated solution. One of his most valuable contributions was developing a student-athlete financial aid tracker that provided coaches with real-time roster information and a clear understanding of available scholarship and academic aid dollars, allowing them to make informed recruiting offers. What impressed me most about Daniel was his ability to move beyond identifying problems and recommending solutions. He worked directly alongside the people involved, developed practical solutions, and ensured they were effective and sustainable. Daniel brings a rare combination of technical expertise, problem-solving ability, and a hands-on approach to his work. Any organization navigating complex processes and disconnected systems would be fortunate to have him on their team.',
  name: 'Scott Sorgea',
  title: 'Athletic Director',
  organization: 'Jessup University',
}

// Shown on the homepage About section and again on the About page.
export const STATS = [
  { figure: '$3.2B', label: 'Assets managed', detail: 'Folio Dynamix' },
  { figure: '900+', label: 'Players and 88 teams run', detail: 'Greenhaven Soccer Club' },
  { figure: '$2M', label: 'Cost reductions delivered', detail: 'William Jessup University' },
]
