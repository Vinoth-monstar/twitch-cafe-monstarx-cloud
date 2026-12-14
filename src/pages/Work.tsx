import { Link } from '@tanstack/react-router'
import { ArrowUpRight, Coffee, Laptop, Users } from 'lucide-react'
import { LocalizedMain } from '@/components/LocalizedMain'
import { useLanguage } from '@/components/LanguageProvider'
import { Eyebrow, ExternalLink, PageLink, Photo, Reveal } from '@/components/ui'
import { cafe } from '@/data/cafe'
import { workFaq } from '@/data/work'

const moments = [
  {
    title: 'Your laptop, your coffee',
    copy: 'Settle into a little work over a familiar cup. A laptop session, some reading or a fresh idea can be part of your coffee stop.',
    Icon: Laptop,
  },
  {
    title: 'A coffee meeting in PJ',
    copy: 'Catch up with a colleague or meet a client in a relaxed café setting. Tell us your group size and preferred time so we can discuss the arrangements.',
    Icon: Users,
  },
  {
    title: 'Something for your break',
    copy: 'Coffee from The Hub Coffee Roasters, signature drinks, comforting food and bakes. Take a look at the menu and find your next usual.',
    Icon: Coffee,
  },
]

export function WorkPage() {
  const { t } = useLanguage()
  return (
    <LocalizedMain id="main" className="work-page">
      <section className="work-hero page-wrap">
        <div className="work-hero-copy">
          <Eyebrow>Work from café · Section 19, PJ</Eyebrow>
          <h1>{t('A work-friendly café in Petaling Jaya.')}</h1>
          <p>{t('Bring a laptop, take a coffee break, or meet a colleague over a cup. Twitch Cafe PJ is your neighbourhood café at 3 Two Square in Section 19, Petaling Jaya.')}</p>
          <div className="work-actions">
            <PageLink to="/visit" design="nocturne">Plan your visit</PageLink>
            <PageLink to="/menu" design="nocturne" secondary>Explore the menu</PageLink>
          </div>
        </div>
        <figure className="work-hero-photo">
          <Photo image="sunlit-interior" alt="Sunlit tables and window seating inside Twitch Cafe PJ" priority />
          <figcaption>{t('A little space for your workday.')}</figcaption>
        </figure>
      </section>

      <section className="work-moments page-wrap section-space" aria-label={t('Coffee, work and informal meetings')}>
        {moments.map(({ title, copy, Icon }, index) => (
          <Reveal key={title} delay={index * 0.06}>
            <div className="work-moment">
              <Icon size={24} strokeWidth={1.2} aria-hidden="true" />
              <h2>{t(title)}</h2>
              <p>{t(copy)}</p>
            </div>
          </Reveal>
        ))}
      </section>

      <section className="work-planning section-space">
        <div className="page-wrap work-planning-grid">
          <Reveal className="work-detail-photo">
            <Photo image="client-coffee-and-cookie" alt="A latte and cookie ready for a coffee break at Twitch Cafe" />
          </Reveal>
          <Reveal className="work-planning-copy">
            <Eyebrow>A little planning goes a long way</Eyebrow>
            <h2>{t('Make time for a good cup.')}</h2>
            <p>{t('For a work-from-café visit or an informal meeting, let us know when you have in mind. If your visit depends on Wi-Fi, a power socket or particular seating, check current availability with us before setting out.')}</p>
            <ul>
              <li>{t('Your preferred day and time')}</li>
              <li>{t('How many people are coming')}</li>
              <li>{t('Any connection, charging or seating needs')}</li>
            </ul>
            <div className="work-actions">
              <ExternalLink href={cafe.instagram} button>Ask us on Instagram</ExternalLink>
              <Link to="/gather" hash="enquire" className="text-link"><span>{t('Plan a small meeting')}</span><ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="work-faq page-wrap section-space" aria-labelledby="work-questions">
        <Reveal className="work-faq-heading">
          <Eyebrow>Before you come over</Eyebrow>
          <h2 id="work-questions">{t('A few things worth knowing.')}</h2>
          <p>{t('A little help planning a laptop visit or coffee meeting at Twitch Cafe PJ.')}</p>
          <PageLink to="/visit" design="nocturne" secondary>Get directions</PageLink>
        </Reveal>
        <div className="work-faq-list">
          {workFaq.map(({ q, a }, index) => (
            <details key={q} open={index === 0}>
              <summary><span>{t(q)}</span><span className="work-faq-toggle" aria-hidden="true">+</span></summary>
              <p>{t(a)}</p>
            </details>
          ))}
        </div>
      </section>
    </LocalizedMain>
  )
}
