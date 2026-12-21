import { screen, within } from '@testing-library/react'
import { renderRoute } from './renderRoute'

describe('homepage', () => {
  it('leads with the hero headline and both CTAs', () => {
    renderRoute('/')
    expect(
      screen.getByRole('heading', { level: 1, name: /keep your tools\. lose the busywork/i })
    ).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: /book a 15-minute call/i }).length).toBeGreaterThan(0)
    expect(screen.getByRole('link', { name: /see how it works/i })).toBeInTheDocument()
  })

  // The name story is no longer its own section. It moved into the hero so the
  // pronunciation is read above the fold, so it is a div inside the hero rather
  // than a sibling section. Its presence and voice are covered by voice.test.jsx,
  // and the anchor target is asserted below.
  it('keeps the name story in the hero, above the first section', () => {
    const { container } = renderRoute('/')
    const name = container.querySelector('#name')
    expect(name).toBeTruthy()
    expect(name.closest('section')).toBe(container.querySelector('section'))
    expect(name.textContent).toMatch(/YOO-ee/)
  })

  it('renders the sections in order', () => {
    const { container } = renderRoute('/')
    const ids = [...container.querySelectorAll('section[id]')].map((el) => el.id)
    expect(ids).toEqual([
      'problem',
      'diagnostics',
      'services',
      'how-it-works',
      'work',
      'pricing',
      'ownership',
      'about',
      'faq',
      'contact',
    ])
  })

  it('offers both diagnostics with the no-email subline', () => {
    renderRoute('/')
    expect(screen.getByRole('link', { name: /start the health check/i })).toHaveAttribute(
      'href',
      '/audit'
    )
    expect(screen.getByRole('link', { name: /find my bottleneck/i })).toHaveAttribute(
      'href',
      '/bottleneck'
    )
    expect(screen.getByText(/no email required/i)).toBeInTheDocument()
  })

  it('shows every price point', () => {
    renderRoute('/')
    for (const price of [
      '$1,500',
      'First call is free',
      '$3,500+',
      '$7,000+',
      'Quoted',
      '$500',
      '$1,000',
      '$5,000',
      '$10,000+',
    ]) {
      expect(screen.getByText(price)).toBeInTheDocument()
    }
    // Essential is the recommended plan at a fixed price. Small, Connected and
    // Growth are starting prices: the builds are quoted before work starts,
    // Growth is set by SOW.
    expect(screen.getByText('Recommended')).toBeInTheDocument()
    expect(screen.getAllByText(/starting price/i)).toHaveLength(3)
    expect(screen.queryByText(/best value/i)).toBeNull()
    const pricing = document.getElementById('pricing')
    expect(within(pricing).getByRole('heading', { name: 'Custom build' })).toBeInTheDocument()
  })

  // The build sizes are what keep one price from covering a 1-system job and a
  // 5-system job alike. The Workflow Sprint name was retired in Dec 2026.
  it('defines the build sizes', () => {
    renderRoute('/')
    const pricing = document.getElementById('pricing')
    expect(pricing.textContent).toMatch(/one process, connecting up to 2 of the systems/i)
    expect(pricing.textContent).toMatch(/up to 3 of the systems you already use, working together/i)
    expect(pricing.textContent).toMatch(/more than 3 systems, or your own hub or app/i)
    // The quarterly caps were retired; the at-a-time limit is the only cap.
    expect(pricing.textContent).not.toMatch(/per quarter/i)
    expect(document.body.textContent).not.toMatch(/workflow sprint/i)
  })

  // Essential is a fixed price, so its limits are on the card and anything past
  // them points to Growth. The rate lock is scoped to the same plan, so adding
  // locations or systems is a plan change, not a broken promise.
  it('states the Essential limits and the rate lock', () => {
    renderRoute('/')
    const pricing = document.getElementById('pricing')
    expect(pricing.textContent).toMatch(/one process, up to 2 systems, one location/i)
    expect(pricing.textContent).toMatch(/more locations or systems than essential covers\? that’s growth/i)
    expect(pricing.textContent).toMatch(/rate stays locked for as long as you stay on the same plan/i)
  })

  // Keep it running is optional after launch: its card is in the after-launch
  // group, and the FAQ carries its terms. The price must agree in both places.
  it('offers Keep it running and states its terms', () => {
    renderRoute('/')
    const pricing = document.getElementById('pricing')
    expect(pricing.textContent).toMatch(/keep it running/i)
    expect(pricing.textContent).toMatch(/\$500/)
    const faq = document.getElementById('faq')
    expect(faq.textContent).toMatch(/what does keep it running cover\?/i)
    expect(faq.textContent).toMatch(/\$500 a month per build/i)
    expect(faq.textContent).toMatch(/reply within 1 business day/i)
  })

  // Managed publishes its terms on its card and in the FAQ. Change both together.
  it('offers Managed and states its terms', () => {
    renderRoute('/')
    const pricing = document.getElementById('pricing')
    expect(pricing.textContent).toMatch(/managed/i)
    expect(pricing.textContent).toMatch(/\$1,000/)
    expect(pricing.textContent).toMatch(/weekly check/i)
    const faq = document.getElementById('faq')
    expect(faq.textContent).toMatch(/what does managed cover\?/i)
    expect(faq.textContent).toMatch(/unused improvements don’t carry over/i)
  })

  // The "How we work" card says what the person on our side does, with one piece
  // of proof. Managed's card carries the same promise.
  it('shows that a person checks the work', () => {
    renderRoute('/')
    const pricing = document.getElementById('pricing')
    expect(pricing.textContent).toMatch(/Software runs the steps\. A person checks the results\./)
    expect(pricing.textContent).toMatch(/27% too high/)
    expect(pricing.textContent).toMatch(/Checked by a person every week/)
  })

  // Published market ranges sit beside Yui's prices. Firms stay unnamed.
  it('shows what the market usually charges', () => {
    renderRoute('/')
    const pricing = document.getElementById('pricing')
    expect(pricing.textContent).toMatch(/what this usually costs/i)
    expect(pricing.textContent).toMatch(/\$2,500 to \$6,000/)
    expect(pricing.textContent).toMatch(/many firms only quote privately/i)
  })

  // Builds run on accounts in the client's name from day one, so leaving moves
  // nothing. This is what keeps "so you never depend on us" in the "Every build
  // includes" block true, and it must match the client agreement.
  it('says the client owns every build and its accounts', () => {
    renderRoute('/')
    const faq = document.getElementById('faq')
    expect(faq.textContent).toMatch(/who owns what you build/i)
    expect(faq.textContent).toMatch(/runs on accounts in your name/i)
    expect(faq.textContent).toMatch(/billed to you directly/i)
    expect(faq.textContent).toMatch(/we remove our access/i)
    const pricing = document.getElementById('pricing')
    expect(pricing.textContent).toMatch(/written instructions, so you never depend on us/i)
  })

  // The Ownership section restates the FAQ's ownership terms. The hosted app is
  // the one exception, so the "build we make for you" wording and the Security link
  // must stay.
  it('lists the ownership terms and points the app exception at Security', () => {
    renderRoute('/')
    const section = document.getElementById('ownership')
    expect(section.querySelectorAll('li')).toHaveLength(6)
    expect(section.textContent).toMatch(/every build we make for you runs on accounts in your name/i)
    expect(section.textContent).toMatch(/if you leave, we remove our access/i)
    const faq = document.getElementById('faq')
    expect(faq.textContent).toMatch(/operations hub app is the exception/i)
    const link = within(section).getByRole('link', { name: 'Security page' })
    expect(link).toHaveAttribute('href', '/security')
  })

  it('shows the work cards', () => {
    renderRoute('/')
    expect(screen.getByRole('heading', { name: 'Budget Stress Test' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Automated Invoicing' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Connected Operations Hub' })).toBeInTheDocument()
  })

  // The custom-build recording shows a business name and customer names on screen,
  // so the card has to say they are invented.
  it('labels the custom build as fictional data', () => {
    renderRoute('/')
    const work = document.getElementById('work')
    expect(work.textContent).toMatch(/fictional business and invented customers/i)
    const srcs = [...work.querySelectorAll('video')].map((v) => v.getAttribute('src'))
    expect(srcs).toContain('/work/ai-operations-assistant.mp4')
  })

  // The live test is a real call from a real person. Her details are blurred in
  // the recording, and every other pipeline row is seeded. The card has to say
  // both, or the clip reads as a customer result.
  // The custom build leads the section; the live test follows it.
  it('shows the live test first in the work section', () => {
    renderRoute('/')
    const work = document.getElementById('work')
    const headings = [...work.querySelectorAll('h3')].map((h) => h.textContent)
    expect(headings[0]).toBe('Connected Operations Hub')
    expect(work.querySelector('video')).toHaveAttribute('src', '/work/ai-operations-assistant.mp4')
  })

  it('labels the live test as a real call with blurred caller details', () => {
    renderRoute('/')
    const work = document.getElementById('work')
    expect(screen.getByRole('heading', { name: 'Missed-Call Follow-Up' })).toBeInTheDocument()
    expect(work.textContent).toMatch(/caller's name, photo and number are blurred/i)
    expect(work.textContent).toMatch(/other pipeline rows are sample data/i)
    const srcs = [...work.querySelectorAll('video')].map((v) => v.getAttribute('src'))
    expect(srcs).toContain('/work/missed-call-live-test.mp4')
  })

  // The budget demo names a real client, so the card has to say plainly that the
  // figures in the demo are not that client's. Removing this sentence would turn
  // an honest attribution into an implied claim about William Jessup University's
  // actual budget, so it is asserted rather than left to review.
  it('names the client but disclaims the demo data', () => {
    renderRoute('/')
    const work = document.getElementById('work')
    expect(work.textContent).toMatch(/William Jessup University/)
    expect(work.textContent).toMatch(/invented numbers for a fictional contractor/i)
  })

  // Both demos live off-site. react-router's Link renders a relative href and
  // cannot navigate away, so these have to be plain anchors that open in a new
  // tab. This guards against a regression back to <Link>.
  it('links both demos off-site, in a new tab', () => {
    renderRoute('/')
    const links = screen.getAllByRole('link', { name: /open the demo/i })
    expect(links).toHaveLength(2)
    const hrefs = links.map((a) => a.getAttribute('href')).sort()
    expect(hrefs).toEqual([
      'https://automatedinvoicedemo.netlify.app',
      'https://budget-stress-test.netlify.app',
    ])
    for (const a of links) {
      expect(a).toHaveAttribute('target', '_blank')
      expect(a.getAttribute('rel')).toContain('noopener')
    }
  })

  // The site used to assert that no testimonial existed, because there was no
  // real one to show. Now there is one, from a named person, so the guard flips:
  // the quote must match what he supplied word for word, carry his attribution,
  // and sit in the About section, because it describes Daniel's work as a
  // university employee rather than a Yui client engagement.
  const QUOTE =
    'Daniel took a fragmented budget and reporting process, spread across multiple disconnected systems, and transformed it into a streamlined, integrated solution. One of his most valuable contributions was developing a student-athlete financial aid tracker that provided coaches with real-time roster information and a clear understanding of available scholarship and academic aid dollars, allowing them to make informed recruiting offers. What impressed me most about Daniel was his ability to move beyond identifying problems and recommending solutions. He worked directly alongside the people involved, developed practical solutions, and ensured they were effective and sustainable. Daniel brings a rare combination of technical expertise, problem-solving ability, and a hands-on approach to his work. Any organization navigating complex processes and disconnected systems would be fortunate to have him on their team.'

  it.each([
    ['/', 'about'],
    ['/about', 'about-page'],
  ])('%s carries the athletic director reference verbatim, attributed', (path, scope) => {
    const { container } = renderRoute(path)
    const quotes = container.querySelectorAll('blockquote')
    expect(quotes).toHaveLength(1)
    expect(quotes[0].textContent).toBe(QUOTE)
    const figure = quotes[0].closest('figure')
    expect(figure.querySelector('figcaption').textContent).toMatch(/Scott Sorgea/)
    expect(figure.querySelector('figcaption').textContent).toMatch(
      /Athletic Director, Jessup University/
    )
    const home = scope === 'about' ? document.getElementById('about') : screen.getByTestId(scope)
    expect(home.contains(figure)).toBe(true)
  })

  it('keeps the reference out of the Work and Pricing sections', () => {
    renderRoute('/')
    for (const id of ['work', 'pricing']) {
      expect(document.getElementById(id).querySelector('blockquote')).toBeNull()
    }
  })

  it('states the three track-record stats and links to the About page', () => {
    renderRoute('/')
    expect(screen.getByText('$3.2B')).toBeInTheDocument()
    expect(screen.getByText('900+')).toBeInTheDocument()
    expect(screen.getByText('$2M')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /more about daniel/i })).toHaveAttribute(
      'href',
      '/about'
    )
  })

  it('gives every image alt text', () => {
    const { container } = renderRoute('/')
    const images = [...container.querySelectorAll('img')]
    expect(images.length).toBeGreaterThan(0)
    for (const img of images) {
      expect(img.getAttribute('alt')).toBeTruthy()
    }
  })
})

describe('remote assessment', () => {
  it('links the remote card to the paid Cal.com event and offers the fit call', () => {
    renderRoute('/')
    const card = document.getElementById('remote-assessment')
    expect(card).toBeTruthy()
    const book = screen.getByRole('link', { name: /book a remote assessment/i })
    expect(book).toHaveAttribute('href', 'https://cal.com/yuiops/remote-ops-assessment')
    expect(card.textContent).toMatch(/\$1,500/)
    expect(card.textContent).toMatch(/9:00 to 9:45/)
    expect(card.querySelector('a[href="https://cal.com/yuiops/fit-call"]')).toBeTruthy()
  })

  it('presents the assessment as one morning, with a results meeting and an extra-location price', () => {
    renderRoute('/')
    const pricing = document.getElementById('pricing')
    expect(pricing.textContent).toMatch(/one morning, on-site or remote/i)
    expect(pricing.textContent).toMatch(/under 2 hours of the owner’s time/i)
    expect(pricing.textContent).not.toMatch(/full day|one-day/i)
    const card = document.getElementById('remote-assessment')
    expect(card.textContent).toMatch(/done by noon/i)
    expect(card.textContent).toMatch(/within 3 business days\s*results meeting/i)
    expect(card.textContent).toMatch(/add \$250 for each extra location, over video/i)
    expect(card.textContent).not.toMatch(/1:00 to 3:00|3:30 to 4:15/)
    // The assessment happens on the client's screen. Nowhere on the page asks for a login.
    expect(card.textContent).toMatch(/no logins to set up/i)
    expect(document.body.textContent).not.toMatch(/view-only/i)
  })
})

describe('remote monthly plans', () => {
  it('presents on-site and remote as equal, with the same price and builds', () => {
    renderRoute('/')
    const card = document.getElementById('remote-plans')
    expect(card).toBeTruthy()
    expect(card.textContent).toMatch(/two ways to work with us\. one price\./i)
    expect(card.textContent).toMatch(/same monthly price/i)
    expect(card.textContent).toMatch(/1 build at a time on Essential, 2 on Growth/)
    expect(card.textContent).toMatch(/every other week on Essential, weekly on Growth/)
    expect(card.textContent).toMatch(/reserved working time/i)
    // Remote is described by what it includes, never by what it lacks.
    expect(card.textContent).not.toMatch(/in place of|outside sacramento|comes first/i)
  })
})
