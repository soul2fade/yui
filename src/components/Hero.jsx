import { Link } from 'react-router-dom'
import { BookingLink, Eyebrow, Headline } from './ui'
import NameCard from './NameCard'

const TAGS = ['Based in Sacramento', 'Ops management', 'Builds, not decks']

export default function Hero() {
  return (
    <section className="bg-ink text-white">
      {/* Two columns from lg up. The name card used to sit in its own section
          below the fold, which meant the word nobody can pronounce went
          unexplained until after the first scroll. It now fills the empty right
          side of the hero and is read at the same time as the headline. */}
      <div className="mx-auto grid max-w-6xl gap-14 px-6 py-24 sm:px-8 sm:py-32 lg:grid-cols-[minmax(0,1fr)_21rem] lg:items-center lg:gap-16">
        <div>
          <Eyebrow tone="paper">Ops management + workflow builds</Eyebrow>

          <Headline
            as="h1"
            className="mt-6 max-w-3xl text-[2.75rem] text-white sm:text-6xl lg:text-[4rem]"
          >
            Keep your tools.{' '}
            <br className="hidden sm:block" />
            Lose the busywork
          </Headline>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-dark">
            For growing businesses with a team in place and software that doesn&apos;t talk
            to each other. We connect the systems you already pay for, like payroll and
            accounting, so they share information and the numbers match. Then we run the
            operating work on a set rhythm: receivables, vendor follow-up, scheduling and
            the weekly numbers. No new software. No new hires. No strategy decks.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <BookingLink>Book a 15-minute call</BookingLink>
            <Link to="/#how-it-works" className="btn btn-outline">
              See how it works
            </Link>
          </div>

          <ul className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 pt-7">
            {TAGS.map((tag) => (
              <li key={tag} className="mono text-muted-dark">
                {tag}
              </li>
            ))}
          </ul>
        </div>

        {/* Keeps the id the rest of the site and the voice test look for. */}
        <div id="name" className="scroll-mt-24">
          <NameCard tone="ink" />
        </div>
      </div>
    </section>
  )
}
