// PSE recruitment flyer. This page is the flyer: HLP shares its link with the share message.
// Components and colors come from the CoralMind design system (@coralmind/brand, see layout.jsx).

// UW Qualtrics: screening survey (Screening Survey v4) and the anonymous Q&A call sign-up.
const SCREENER_URL = 'https://uwashington.qualtrics.com/jfe/form/SV_cOMk4Odj2uwH1QO';
const QNA_SIGNUP_URL = 'https://uwashington.qualtrics.com/jfe/form/SV_78qGMorpWL8nSZM';
const CONTACT_EMAIL = 'advaitmb@uw.edu';

const QNA_CALLS = [
  { day: 'Thursday, December 17', time: '10:00–11:00 AM Pacific' },
  { day: 'Saturday, December 19', time: '1:00–2:00 PM Pacific' },
];

const FACTS = [
  {
    kicker: 'Time',
    title: 'About six months',
    body: 'Up to about two hours per week, fully remote, on a schedule the group shapes together.',
  },
  {
    kicker: 'Activities',
    title: 'Co-research, not testing',
    body: 'Interviews, workshops, a diary, short at-home tasks, a private online community for the group, and reviewing AI simulations built from your own experience. All sessions with the team are recorded.',
  },
  {
    kicker: 'Pay',
    title: 'Up to $1,000',
    body: '$25 per session, paid after each study phase (about 1.5 to 2 months), plus a completion bonus equal to your session payments.',
  },
  {
    kicker: 'Your choice',
    title: 'Voluntary and confidential',
    body: 'Taking part is voluntary. Your answers go only to the research team.',
  },
];

export const metadata = {
  title: 'Help co-design how AI safety is evaluated',
  description:
    'A University of Washington study, with Data & Society and the Human Line Project, inviting adults who use AI chatbots to join as paid co-researchers.',
  alternates: { canonical: '/study/' },
};

function Arrow() {
  return (
    <span className="cm-btn__arrow" aria-hidden="true">
      &#8594;
    </span>
  );
}

export default function Study() {
  return (
    <>
      <a className="study-skip" href="#main">
        Skip to content
      </a>
      <header className="cm-site-header cm-site-header--hero">
        <div className="cm-site-header__inner">
          <a className="cm-site-header__brand" href="/">
            Behavioral Data Science · University of Washington
          </a>
          <nav className="cm-site-header__nav" aria-label="Study">
            <a href="#who">Who can join</a>
            <a href="#qna">Q&amp;A calls</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="study-hero">
          <div className="container section study-hero__grid">
            <div>
              <p className="eyebrow eyebrow--blue">
                Paid research study · University of Washington
              </p>
              <h1>Help co-design how AI safety is evaluated</h1>
              <p className="study-hero__lede">
                A University of Washington study, in collaboration with Data &amp; Society and the
                Human Line Project, invites adults who use AI chatbots to help co-design how AI
                safety gets evaluated, as paid co-researchers rather than test subjects.
              </p>
              <div className="study-actions">
                <a className="cm-btn cm-btn--primary" href={SCREENER_URL}>
                  Fill out the screening survey
                  <Arrow />
                </a>
                <a className="cm-btn cm-btn--secondary" href="#qna">
                  Join a Q&amp;A call
                </a>
              </div>
              <ul className="study-chips" aria-label="Key facts">
                <li className="chip">Fully remote</li>
                <li className="chip">US and Canada</li>
                <li className="chip">Up to $1,000</li>
              </ul>
            </div>

            <div className="cm-card study-glance">
              <h2>At a glance</h2>
              <dl>
                <dt>Who</dt>
                <dd>Adults who have used AI chatbots for at least six months in total</dd>
                <dt>Time</dt>
                <dd>About six months, up to about two hours per week</dd>
                <dt>Pay</dt>
                <dd>$25 per session plus a completion bonus, up to $1,000 in total</dd>
                <dt>Next step</dt>
                <dd>Fill out the screening survey, or join a Q&amp;A call first</dd>
              </dl>
            </div>
          </div>
        </section>

        <section className="container section" id="who" aria-labelledby="who-title">
          <div className="cm-section-intro">
            <p className="eyebrow eyebrow--blue">Who can join</p>
            <h2 id="who-title">Adults who use AI chatbots</h2>
          </div>
          <div className="study-prose">
            <p>
              Adults 18+ (or older where the local age of majority is higher) in the US or Canada
              who have used AI chatbots built on large language models, such as ChatGPT or Claude,
              for at least six months in total, for any purpose, and who want to better understand
              their own AI use.
            </p>
            <p>
              This includes people who have used chatbots for emotional or mental-health support,
              and people who feel that use has harmed them.
            </p>
          </div>
        </section>

        <section className="container section" aria-labelledby="what-title">
          <div className="cm-section-intro">
            <p className="eyebrow eyebrow--blue">What taking part looks like</p>
            <h2 id="what-title">Six months as a paid co-researcher</h2>
          </div>
          <div className="cm-defgrid cm-defgrid--4">
            {FACTS.map((fact, index) => (
              <div className="cm-defgrid__item" key={fact.kicker}>
                <p className="cm-defgrid__num">{String(index + 1).padStart(2, '0')}</p>
                <p className="cm-defgrid__kicker">{fact.kicker}</p>
                <h3 className="cm-defgrid__title">{fact.title}</h3>
                <p className="cm-defgrid__body">{fact.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="study-band" id="qna" aria-labelledby="qna-title">
          <div className="container section">
            <div className="cm-section-intro">
              <p className="eyebrow eyebrow--blue">Q&amp;A calls</p>
              <h2 id="qna-title">Have questions first?</h2>
              <p className="study-prose">
                Join a one-hour Q&amp;A call on Zoom with the research team. Sign up for a call to
                get the Zoom link. Sign-up is anonymous: it asks only which call you plan to join.
              </p>
            </div>
            <ul className="study-calls">
              {QNA_CALLS.map((call) => (
                <li className="cm-card" key={call.day}>
                  <h3>{call.day}</h3>
                  <p>{call.time} · Zoom · one hour</p>
                </li>
              ))}
            </ul>
            <a className="cm-btn cm-btn--primary" href={QNA_SIGNUP_URL}>
              Sign up for a Q&amp;A call
              <Arrow />
            </a>
          </div>
        </section>

        <div className="container section">
          <section className="cm-cta-band" aria-labelledby="cta-title">
            <div className="cm-cta-band__inner">
              <h2 id="cta-title">Ready to take part?</h2>
              <p>
                If you want to take part, fill out the screening survey. If you have questions
                first, join one of our Q&amp;A calls.
              </p>
              <div className="cm-cta-band__actions">
                <a className="cm-btn cm-btn--primary" href={SCREENER_URL}>
                  Fill out the screening survey
                  <Arrow />
                </a>
                <a className="cm-btn cm-btn--secondary" href={QNA_SIGNUP_URL}>
                  Sign up for a Q&amp;A call
                </a>
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="study-footer" id="contact">
        <div className="container study-footer__inner">
          <div>
            <h2 className="text-h5">Contact</h2>
            <p>
              Questions about the study: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </p>
            <p>
              UW IRB STUDY00026398 · Principal Investigator: Jina Suh, PhD, University of
              Washington. In collaboration with Data &amp; Society and the Human Line Project.
            </p>
          </div>
          <div>
            <h2 className="text-h5">Support</h2>
            <p>
              If you are struggling right now, support is available. In the US and Canada, call or
              text 988 (Suicide and Crisis Lifeline). In the US, you can also text HOME to 741741
              (Crisis Text Line).
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
