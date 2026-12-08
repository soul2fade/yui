import { Eyebrow, Headline } from './ui'

const SERVICES = [
  {
    name: 'Make your systems agree',
    body:
      'Your job software, your books and your payroll each hold part of the picture, and the numbers rarely match. We connect the systems you already pay for so they share information, automate the handoffs between them, and build a custom tool when nothing fits.',
    points: ['Numbers that match across systems', 'Intake to invoice, no double entry', 'Built on tools you own'],
  },
  {
    name: 'Run the operating work',
    body:
      'We take recurring operations work off your team’s plate and run it on a set rhythm: scheduling, receivables, vendors and the weekly numbers. Every build comes with written instructions and a named owner on your team, so nothing depends on us.',
    points: ['Weekly operating rhythm', 'Vendor and receivables follow-through', 'Documented, handoff-ready processes'],
  },
]

export default function Services() {
  return (
    <section id="services" className="border-b border-line bg-paper">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:px-8">
        <Eyebrow>What we do</Eyebrow>
        <Headline as="h2" className="mt-5 max-w-2xl text-4xl text-ink sm:text-5xl">
          Two ways we take work off your plate
        </Headline>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
          We fix the process first, then build the system that runs it.
        </p>

        {/* Subgrid keeps the number, heading, body and bullet block on shared row
            tracks, so the divider above the bullets lands at the same height in
            every card regardless of how long the body copy runs. */}
        <ol className="mt-14 grid gap-5 md:grid-cols-2 md:grid-rows-[auto_auto_1fr_auto]">
          {SERVICES.map((service, i) => (
            <li
              key={service.name}
              className="card flex flex-col p-7 sm:p-8 md:grid md:grid-rows-subgrid md:row-span-4 md:gap-y-0"
            >
              <span className="mono text-accent">{String(i + 1).padStart(2, '0')}</span>
              <h3
                className="mt-4 text-2xl text-ink"
                style={{ fontWeight: 600, letterSpacing: '-0.03em' }}
              >
                {service.name}
              </h3>
              <p className="mt-3.5 leading-relaxed text-muted">{service.body}</p>
              <ul className="mt-6 space-y-2.5 border-t border-line pt-6">
                {service.points.map((point) => (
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
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
