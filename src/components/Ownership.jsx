import { Link } from 'react-router-dom'
import { Eyebrow, Headline } from './ui'

// Every bullet here restates a term already published in FAQ.jsx (the access
// and ownership answers). If one changes, change both.
// The hosted operations hub app (app.thebenchcoo.com) is Yui's own platform,
// not a build made for one client, and runs on Yui's own accounts. That is why
// bullets 2 and 4 say "every build we make for you" (which excludes it) and why
// the last bullet names it. Do not widen bullets 2 or 4 to "everything we
// build".
const SECURITY_LINK_CLASS =
  'text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent'

const TERMS = [
  'The assessment needs no logins. We look at your software with you, on your screen.',
  'Every build we make for you runs on accounts in your name.',
  'Any new service a build needs is billed to you directly, with the cost in your Statement of Work before work starts.',
  'You keep every build we make for you and its written instructions.',
  'If you leave, we remove our access.',
  <>
    Our operations hub app is the exception: it runs on our platform, and our{' '}
    <Link to="/security" className={SECURITY_LINK_CLASS}>
      Security page
    </Link>{' '}
    explains how we protect it.
  </>,
]

export default function Ownership() {
  return (
    <section id="ownership" className="border-b border-line bg-paper">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:px-8">
        <Eyebrow>Ownership</Eyebrow>
        <Headline as="h2" className="mt-5 max-w-2xl text-4xl text-ink sm:text-5xl">
          Your business. Your systems. Your data
        </Headline>

        <ul className="mt-14 max-w-3xl space-y-3.5">
          {TERMS.map((term, i) => (
            <li key={i} className="flex gap-3 text-lg leading-relaxed text-ink">
              <span
                aria-hidden="true"
                className="mt-[0.7rem] block shrink-0 bg-accent"
                style={{ width: 7, height: 7, borderRadius: 2 }}
              />
              <span>{term}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
