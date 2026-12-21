import { Eyebrow, Headline } from './ui'

// Every answer here restates a term already published elsewhere on the site
// (Pricing, How it works, the remote assessment card). If one of those terms
// changes, change it here too.
// Three answers publish terms of their own:
// - Keep it running and Managed: their terms are published here and on their
//   pricing cards in Pricing.jsx. Change both together.
// - Ownership: settled Nov 2026. Every build made for a client runs on accounts
//   in the client's name from day one, billed to them directly, so nothing
//   moves when they leave. The client agreement must say the same thing.
//   Exception (Dec 2026): the hosted operations hub app (app.thebenchcoo.com)
//   is not a build made for one client. It runs on Yui's own accounts, which is
//   why the ownership answer names it as the exception. Ownership.jsx restates
//   these terms; change both together.
// Never name the underlying platforms here; say "accounts in your name".
const QUESTIONS = [
  {
    q: 'Do we have to switch software?',
    a: 'No. We build on the tools you already pay for and connect them so they share information. A custom tool only comes in when nothing you own fits the job.',
  },
  {
    q: 'What access do you need to our systems?',
    a: 'None for the assessment. We look at your software with you, on your screen, so there are no logins to set up. Anything a build needs is written into the Statement of Work before work starts.',
  },
  {
    q: 'How does the $1,500 assessment credit work?',
    a: 'The full $1,500 counts toward your first month if you start a monthly plan within two weeks of your results. On-site and remote work the same way.',
  },
  {
    q: 'What does Keep it running cover?',
    a: 'It keeps one finished build working, for $500 a month per build, starting after the 30 days of fixes. We watch for failed runs, fix what breaks, and update the build when one of your systems changes how it connects. We reply within 1 business day. Anything new, like another step, another system, or a new report, is quoted as a new build.',
  },
  {
    q: 'What does Managed cover?',
    a: 'For $1,000 a month, we keep every build we made for you running and check its work each week against your systems. When something looks off, we flag it and fix it once you approve. You also get one small improvement a month to a build you already have, using the systems it already connects, and a 30-minute monthly review with the person who owns your builds. Unused improvements don’t carry over. A new process or a new system is quoted as a new build. We reply within 1 business day.',
  },
  {
    q: 'Who owns what you build, and what if we leave?',
    a: 'You do. Every build we make for you runs on accounts in your name, and any new service a build needs is billed to you directly, with the cost listed in your Statement of Work before work starts. If you leave, you keep every build and its written instructions, and we remove our access. Or keep us on any build for $500 a month. Our operations hub app is the exception: it runs on our platform, and our Security page explains how we protect it.',
  },
  {
    q: 'Can we cancel a monthly plan?',
    a: 'Yes. All monthly plans are month to month, with 30 days’ notice to cancel. No annual contract.',
  },
  {
    q: 'Do you work with businesses outside Sacramento?',
    a: 'Yes. Remote clients pay the same monthly price and get reserved working time with us every week, with priorities meetings over video instead of site visits.',
  },
  {
    q: 'What happens on the 15-minute call?',
    a: 'We ask what breaks most often and where your week goes. If we are not the right help, we say so on the call.',
  },
]

export default function FAQ() {
  return (
    <section id="faq" className="border-b border-line bg-paper">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:px-8">
        <Eyebrow>Questions</Eyebrow>
        <Headline as="h2" className="mt-5 max-w-2xl text-4xl text-ink sm:text-5xl">
          Before you book
        </Headline>

        <div className="mt-14 divide-y divide-line border-y border-line">
          {QUESTIONS.map((item) => (
            <details key={item.q} className="group py-6">
              <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 text-xl text-ink [&::-webkit-details-marker]:hidden">
                <span style={{ fontWeight: 600, letterSpacing: '-0.02em' }}>{item.q}</span>
                <span aria-hidden="true" className="shrink-0 text-2xl leading-none text-accent transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-4 max-w-2xl leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
