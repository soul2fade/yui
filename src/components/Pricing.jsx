import { BookingLink, Eyebrow, Headline } from './ui'
import { BOOKING_HREF, REMOTE_ASSESSMENT_HREF } from '../site'

// Pricing is two questions. Step 1 (BUILDS): what do you need built? One-time
// builds are sized by how many systems they touch. Step 2 (PLANS): what happens
// after launch? Hand it off, or keep us on with a monthly plan.
// History: Small and Connected replace the single "Workflow Sprint" card. Its
// over-limit rule (split into phases priced at $3,500+ each) is why Connected
// starts at $7,000: 3 systems is two phases.
// The build sizes (up to 2 systems, up to 3, more than 3) are reused by Essential
// and Growth and by MARKET_RATES, so change them together.
const BUILDS = [
  {
    name: 'Ops Assessment',
    price: '$1,500',
    cadence: 'one morning, on-site or remote',
    secondary: 'First call is free',
    body: 'One morning inside your operation. We find where time, margin, and capacity are leaking, and leave you a ranked plan to fix it.',
    points: [
      'One morning with your operations manager, on-site or over video',
      'Under 2 hours of the owner’s time, results meeting included',
      'Where your time and money actually go',
      'A software audit: duplicate seats, overlapping tools, and shelfware to retire',
      'A ranked to-do list you can work through yourself',
      'The full $1,500 counts toward your first month if you sign on within two weeks of your results',
    ],
  },
  {
    name: 'Small build',
    // A starting price: the quote is fixed before work starts. Same "+" format as
    // Growth so the price row stays on one line.
    price: '$3,500+',
    cadence: 'one-time',
    secondary: 'Starting price · fixed before we start',
    body: 'Pick the one bottleneck eating your week. We fix the process first, then build the system that runs it.',
    // The first point is the scope of a Small build. Essential reuses it.
    points: [
      'One process, connecting up to 2 of the systems you already use',
      'For example: a new inquiry becomes a scheduled job; a closed job sends its invoice; vendor bills land in QuickBooks matched to the PO',
      'Scope signed off in week one, working by week four',
    ],
  },
  {
    name: 'Connected build',
    price: '$7,000+',
    cadence: 'one-time',
    secondary: 'Starting price · fixed before we start',
    body: 'When the fix spans 3 of your systems, we build it in two phases and price both before we start.',
    points: [
      'Up to 3 of the systems you already use, working together',
      'Built in two phases, both priced before we start',
      'Timeline fixed in your Statement of Work',
    ],
  },
  {
    name: 'Custom build',
    price: 'Quoted',
    cadence: 'one-time',
    secondary: 'Priced in your Statement of Work',
    body: 'More than 3 systems, several locations, or a tool built for how your business runs.',
    points: [
      'More than 3 systems, or your own hub or app',
      'Several locations? We scope those here too',
      'Scope, price and timeline fixed in your Statement of Work before we start',
    ],
  },
]

// What every one-time build comes with. "Written instructions, so you never
// depend on us" stays true only because every build runs on accounts in the
// client's name (see FAQ.jsx).
const BUILD_INCLUDES = [
  'A 1-hour handoff with the person on your team who’ll own it',
  'Written instructions, so you never depend on us',
  'Fixes for 30 days after launch',
  'Everything runs on accounts in your name',
]

const HUMAN_CHECKS = [
  'A named person on our side and a named owner on yours, for every build',
  'A weekly check of what your builds produced against your systems, on Managed',
  'A monthly review of whether your job, billing and payroll numbers match, on Essential',
  'A reply within 1 business day',
  'On-site across the Sacramento area, or over video',
]

// Keep it running and Managed publish their terms here and in the FAQ; change
// both together.
const PLANS = [
  {
    name: 'Keep it running',
    price: '$500',
    cadence: 'per month, per build',
    secondary: 'Starts after the 30 days of fixes',
    body: 'We keep one finished build working.',
    points: [
      'We watch for failed runs and fix what breaks',
      'We update the build when one of your systems changes how it connects',
      'A reply within 1 business day',
      'Anything new, like another step, another system, or a new report, is quoted as a new build',
    ],
  },
  {
    name: 'Managed',
    price: '$1,000',
    cadence: 'per month',
    secondary: 'Checked by a person every week',
    body: 'Every build kept running, plus a weekly check that each one is doing its job.',
    points: [
      'Every build we made for you kept running, with a reply within 1 business day',
      'A weekly check of what your builds produced against your systems. When something looks off, we flag it and fix it once you approve',
      'One small improvement a month to a build you already have, using the systems it already connects',
      'Unused improvements don’t carry over',
      'A 30-minute monthly review with the person who owns your builds',
    ],
  },
  {
    name: 'Ops Essential',
    price: '$5,000',
    cadence: 'per month',
    secondary: '1 build at a time',
    badge: 'Recommended',
    body: 'One build always in progress, and a monthly check that your numbers agree across systems.',
    points: [
      // Fixed price, so the limits are written here. They match the Small build.
      // Past them is Growth (see the footnote under the cards).
      'One build in progress at a time: one process, up to 2 systems, one location',
      'A 30-minute priorities meeting every other week',
      'A monthly numbers review: whether your job, billing, and payroll numbers match across systems, and what to fix where they don’t',
      'Clean numbers all year, ready for your CPA at year-end and your workers’ comp audit',
      // Dollars come from the client's own pay rates, never an estimate.
      'A monthly report: what we built, how often it ran, and the hours and dollars it’s saved since you joined',
      'Every 3 months: your next 3 builds, ranked by what each one saves',
      'Everything we build for you kept running while you’re on the plan',
    ],
  },
  {
    name: 'Ops Growth',
    // "Starting at" lives in the secondary row, not the price row: the full phrase
    // at price size would wrap on a 4-column desktop row and push this card's
    // price out of line with the others.
    price: '$10,000+',
    cadence: 'per month',
    secondary: 'Starting price · 2 builds at a time*',
    body: 'Two builds at once plus hands-on operations leadership, priced to your locations, systems, and team.',
    points: [
      'Everything in Essential, with a weekly 45-minute priorities meeting',
      'Two builds in progress at a time',
      'Builds across more than 2 systems or several locations, scoped in your Statement of Work',
      'Team training when each build goes live',
      'A quarterly software and vendor review: duplicate seats, overlapping tools, and renewals coming due',
      'Margin by service line each month, from your job and payroll numbers',
      'A delegation plan: which decisions come off your plate, who takes them, and by when',
    ],
  },
]

// The remote assessment runs the same morning as the on-site one, over video. These
// times must match the Cal.com event (180 minutes from 9:00) and its
// "Assessment Days" schedule.
const REMOTE_DAY = [
  {
    time: 'Beforehand',
    what: 'View-only access',
    detail:
      'You give us view-only logins at least 2 business days ahead. Nothing gets changed. If a login would cost you an extra seat, we review that system on your screen instead.',
  },
  {
    time: '9:00 to 9:45',
    what: 'Owner alignment',
    detail: 'Your priorities and where you think time and money are leaking.',
  },
  {
    time: '10:00 to 12:00',
    what: 'Live walkthrough',
    detail:
      'Your team shares their screen while doing real job entry, invoicing and dispatch. We watch, we don’t interrupt. Your part is done by noon.',
  },
  {
    time: 'That afternoon',
    what: 'Software review',
    detail:
      'We go through settings, duplicate seats, broken exports, and steps done twice. Nobody on your team needs to join.',
  },
  {
    time: 'Within 3 business days',
    what: 'Results meeting',
    detail: 'One hour online. You get the written report, and we walk through the top 3 fixes.',
  },
]

// On-site vs remote monthly plans. Framed as two equal ways to work: what is
// shared comes first, then each mode is described by what it includes, never by
// what it lacks. Keep the build counts and meeting cadence in step with PLANS.
const INCLUDED_EITHER_WAY = [
  'Same monthly price',
  '1 build at a time on Essential, 2 on Growth',
  'A priorities meeting every other week on Essential, weekly on Growth',
  'The same reports on what we built and what it saved',
]

const WORK_MODES = [
  {
    name: 'On-site (Sacramento area)',
    points: [
      'We work inside your operation, at your location',
      'Site visits whenever a build needs eyes on the work',
    ],
  },
  {
    name: 'Remote',
    points: [
      'Reserved working time with us every week, booked when it suits your team',
      'Priorities meetings over video, so nothing waits for a drive',
    ],
  },
]

function Bullets({ items }) {
  return (
    <ul className="mt-4 space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-[0.9375rem] text-ink">
          <span
            aria-hidden="true"
            className="mt-[0.45rem] block shrink-0 bg-accent"
            style={{ width: 7, height: 7, borderRadius: 2 }}
          />
          {item}
        </li>
      ))}
    </ul>
  )
}

// One group of four price cards. Subgrid puts every card's label, title, price,
// secondary line, body, list and button on shared row tracks, so the prices
// line up across a row even when a title wraps.
function TierGrid({ tiers, className }) {
  return (
    <div className={`${className} grid gap-5 sm:grid-cols-2 lg:grid-cols-4`}>
      {tiers.map((tier) => (
        <div
          key={tier.name}
          className={`card flex flex-col p-7 sm:grid sm:grid-rows-subgrid sm:row-span-7 sm:gap-y-0 ${tier.badge ? 'ring-1 ring-accent' : ''}`}
        >
          <div className="flex min-h-6 items-start justify-between gap-2">
            <span className="mono text-muted">{tier.cadence}</span>
            {tier.badge && (
              <span className="mono rounded-full bg-accent px-2.5 py-1 text-white">
                {tier.badge}
              </span>
            )}
          </div>
          <h3
            className="mt-5 text-xl text-ink"
            style={{ fontWeight: 600, letterSpacing: '-0.02em' }}
          >
            {tier.name}
          </h3>
          <div
            className="mt-4 text-4xl text-ink"
            style={{ fontWeight: 600, letterSpacing: '-0.04em' }}
          >
            {tier.price}
          </div>
          {/* Always rendered so every card keeps the same row count for the subgrid. */}
          <p className="mono mt-2 text-accent" aria-hidden={tier.secondary ? undefined : true}>
            {tier.secondary}
          </p>
          <p className="mt-4 leading-relaxed text-muted">{tier.body}</p>
          <ul className="mt-6 flex-1 space-y-2.5 border-t border-line pt-6">
            {tier.points.map((point) => (
              <li key={point} className="flex gap-3 text-[0.9375rem] text-ink">
                <span
                  aria-hidden="true"
                  className="mt-[0.45rem] block shrink-0 bg-accent"
                  style={{ width: 7, height: 7, borderRadius: 2 }}
                />
                {point}
              </li>
            ))}
          </ul>
          <BookingLink variant="outline-ink" className="mt-7">
            Book a 15-minute call
          </BookingLink>
        </div>
      ))}
    </div>
  )
}

function GroupLabel({ label, line, className }) {
  return (
    <div className={className}>
      <span className="mono text-accent">{label}</span>
      <p className="mt-2 max-w-2xl leading-relaxed text-muted">{line}</p>
    </div>
  )
}

// Sacramento-Roseville-Folsom metro medians, BLS OEWS May 2025, checked on
// 2026-10-26 in the BLS OEWS query system (data.bls.gov/oes, area 0040900).
// Medians, not means, because they are the conservative number. Update each
// spring when BLS publishes the next May release.
const HIRE_COSTS = [
  {
    option: 'Hire an ops manager',
    cost: '$118,460',
    note: 'One person, still depending on staff or vendors to build anything',
  },
  {
    option: 'Hire an office supervisor',
    cost: '$77,350',
    note: 'More management capacity, but the manual steps stay manual',
  },
  {
    option: 'Hire another admin',
    cost: '$55,020',
    note: 'More payroll, and the broken process stays broken',
  },
]

// Market ranges come from published pricing pages, recorded with sources and
// dates in Yui’s internal pricing reference (Dec 2026). Refresh every quarter.
// Never name other firms on the site.
const MARKET_RATES = [
  {
    work: 'A paid look at how your operations run',
    market: 'Free to $7,500',
    yui: 'Ops Assessment: $1,500, credited to your first month if you sign within two weeks',
  },
  {
    work: 'One process across up to 2 systems',
    market: '$2,500 to $6,000',
    yui: 'Small build: from $3,500',
  },
  {
    work: 'Several systems working as one',
    market: '$6,000 to $25,000+',
    yui: 'Connected build: from $7,000. Custom build: quoted',
  },
  {
    work: 'Keeping a build running',
    market: '$199 to $500 a month',
    yui: 'Keep it running: $500 a month per build',
  },
  {
    work: 'Running it plus monthly improvements',
    market: '$750 to $2,500 a month',
    yui: 'Managed: $1,000 a month, with a weekly check of the work',
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="border-b border-line bg-paper">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:px-8">
        <Eyebrow>Pricing</Eyebrow>
        <Headline as="h2" className="mt-5 max-w-2xl text-4xl text-ink sm:text-5xl">
          Plain numbers, no surprises
        </Headline>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
          Start with an assessment or go straight to a build. The monthly plans are month
          to month. We would rather earn them than lock you in.
        </p>

        <GroupLabel
          className="mt-14"
          label="Step 1 · Get it built"
          line="Start with an assessment, or go straight to a build sized to the systems it connects."
        />
        <TierGrid tiers={BUILDS} className="mt-6" />

        <div className="mt-6 border-t border-line pt-6">
          <h4 className="mono text-muted">Every build includes</h4>
          <Bullets items={BUILD_INCLUDES} />
        </div>

        {/* The 27% comes from Yui’s own test on sample data (Nov 2026). Keep the
            tool unnamed. Every bullet restates a term published on a pricing card
            or in the FAQ; change them together. */}
        <div className="card mt-5 p-7 sm:p-8">
          <span className="mono text-accent">How we work</span>
          <h3
            className="mt-3 text-2xl text-ink"
            style={{ fontWeight: 600, letterSpacing: '-0.02em' }}
          >
            Software runs the steps. A person checks the results.
          </h3>
          <Bullets items={HUMAN_CHECKS} />
          <p className="mt-5 max-w-2xl leading-relaxed text-muted">
            In one test we ran on a sample shop’s data, a reporting tool gave a clean
            unbilled total that was 27% too high. One line from someone who knew how the
            office types customer names fixed it. That check is the job.
          </p>
        </div>

        <GroupLabel
          className="mt-14"
          label="Step 2 · After launch"
          line="Hand it off and run it yourself with the written instructions, with no monthly fee from us. Or keep us on:"
        />
        <TierGrid tiers={PLANS} className="mt-6" />

        <p className="mt-5 text-sm text-muted">
          Keep it running covers one build. Managed covers every build we made for you and
          checks their work each week. Ops Essential keeps building: a new build always in
          progress, plus the monthly numbers review. All monthly plans are month to month,
          with 30 days’ notice to cancel. Your monthly rate stays locked for as long as you
          stay on the same plan. Need more locations or systems than Essential covers?
          That’s Growth. *Growth starts at $10,000 a month and is priced in your Statement
          of Work, based on your locations, systems, and team size.
        </p>

        <div id="remote-assessment" className="card mt-5 p-7 sm:p-8">
          {/* Solid pill, larger than the standard eyebrow, so remote visitors spot
              it while scanning the pricing section. */}
          <span
            className="mono inline-block rounded-full bg-accent px-3.5 py-1.5 text-white"
            style={{ fontSize: 13 }}
          >
            Prefer remote?
          </span>
          <h3
            className="mt-3 text-2xl text-ink"
            style={{ fontWeight: 600, letterSpacing: '-0.02em' }}
          >
            Same assessment, over video
          </h3>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted">
            If a site visit doesn’t fit your schedule or your location, we run the same
            one-morning Ops Assessment online. One booking, one morning, same report, same $1,500,
            credited in full to your first month if you start a monthly plan within two
            weeks of your results.
          </p>
          <dl className="mt-6 divide-y divide-line border-y border-line">
            {REMOTE_DAY.map((row) => (
              <div
                key={row.time}
                className="grid gap-1 py-4 sm:grid-cols-[9rem_11rem_minmax(0,1fr)] sm:items-baseline sm:gap-6"
              >
                <dt className="mono text-muted">{row.time}</dt>
                <dd className="text-ink" style={{ fontWeight: 600 }}>
                  {row.what}
                </dd>
                <dd className="text-muted">{row.detail}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm text-muted">
            The $1,500 covers one location. Add $250 for each extra location, over video. Paid
            when you book. Times are Pacific.
          </p>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href={REMOTE_ASSESSMENT_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-accent shrink-0"
            >
              Book a remote assessment
            </a>
            <p className="text-sm text-muted">
              Not sure yet?{' '}
              <a
                href={BOOKING_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink underline underline-offset-4"
              >
                Book a 15-minute call
              </a>{' '}
              first.
            </p>
          </div>
        </div>

        <div id="remote-plans" className="card mt-5 p-7 sm:p-8">
          <span className="mono text-accent">On-site or remote</span>
          <h3
            className="mt-3 text-2xl text-ink"
            style={{ fontWeight: 600, letterSpacing: '-0.02em' }}
          >
            Two ways to work with us. One price.
          </h3>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted">
            We’re based in Sacramento and work on-site across the area. Further out, we
            run the same plans remotely. The builds, the priorities meetings, and the
            reporting don’t change. What changes is where we work, not what you get.
          </p>
          <div className="mt-6 border-t border-line pt-6">
            <h4 className="mono text-muted">Included either way</h4>
            <Bullets items={INCLUDED_EITHER_WAY} />
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {WORK_MODES.map((mode) => (
              <div key={mode.name} className="rounded-xl border border-line p-6">
                <h4 className="text-ink" style={{ fontWeight: 600 }}>
                  {mode.name}
                </h4>
                <Bullets items={mode.points} />
              </div>
            ))}
          </div>
          <p className="mt-5 text-sm text-muted">
            Everything you get is written into your Statement of Work before you start.
          </p>
        </div>

        <div className="card mt-5 p-7 sm:p-8">
          <span className="mono text-accent">What the alternative costs in Sacramento</span>
          <dl className="mt-5 divide-y divide-line border-y border-line">
            {HIRE_COSTS.map((row) => (
              <div
                key={row.option}
                className="grid gap-1 py-4 sm:grid-cols-[14rem_9rem_minmax(0,1fr)] sm:items-baseline sm:gap-6"
              >
                <dt className="text-ink" style={{ fontWeight: 600 }}>
                  {row.option}
                </dt>
                <dd className="text-ink">{`${row.cost}/yr`}</dd>
                <dd className="text-muted">{row.note}</dd>
              </div>
            ))}
            <div className="grid gap-1 py-4 sm:grid-cols-[14rem_9rem_minmax(0,1fr)] sm:items-baseline sm:gap-6">
              <dt className="text-accent" style={{ fontWeight: 600 }}>
                Ops Essential
              </dt>
              <dd className="text-ink">$5,000/mo</dd>
              <dd className="text-muted">
                One build always in progress plus a monthly numbers review. No payroll tax,
                no benefits, month to month.
              </dd>
            </div>
          </dl>
          <p className="mt-4 text-sm text-muted">
            Salaries are median base pay before benefits, Sacramento-Roseville-Folsom metro,
            U.S. Bureau of Labor Statistics (OEWS, May 2025). Nationally, benefits add about
            30% on top of wages for private employers (BLS, June 2026).
          </p>
        </div>

        <div className="card mt-5 p-7 sm:p-8">
          <span className="mono text-accent">What this usually costs</span>
          <dl className="mt-5 divide-y divide-line border-y border-line">
            {MARKET_RATES.map((row) => (
              <div
                key={row.work}
                className="grid gap-1 py-4 sm:grid-cols-[14rem_11rem_minmax(0,1fr)] sm:items-baseline sm:gap-6"
              >
                <dt className="text-ink" style={{ fontWeight: 600 }}>
                  {row.work}
                </dt>
                <dd className="text-ink">{row.market}</dd>
                <dd className="text-muted">{row.yui}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm text-muted">
            Published prices from Sacramento-area firms and national providers, checked
            October to December 2026. Many firms only quote privately, so real quotes vary.
          </p>
        </div>
      </div>
    </section>
  )
}
