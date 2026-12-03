// PSE recruitment flyer. This page is the flyer: HLP shares its link with the share message.
// Styles: the CoralMind Design System in Figma (see study.css), chosen for this page.

// UW Qualtrics: screening survey (Screening Survey v4) and the anonymous Q&A call sign-up.
const SCREENER_URL = 'https://uwashington.qualtrics.com/jfe/form/SV_cOMk4Odj2uwH1QO';
const QNA_SIGNUP_URL = 'https://uwashington.qualtrics.com/jfe/form/SV_78qGMorpWL8nSZM';
const CONTACT_EMAIL = 'advaitmb@uw.edu';

const QNA_CALLS = [
  { label: 'Thursday, December 17 · 10–11 AM Pacific', coral: true },
  { label: 'Saturday, December 19 · 1–2 PM Pacific', coral: false },
];

const FACTS = [
  {
    title: 'About six months',
    body: 'Up to about two hours per week, fully remote, on a schedule the group shapes together.',
  },
  {
    title: 'Co-research, not testing',
    body: 'Interviews, workshops, a diary, short at-home tasks, a private online community for the group, and reviewing AI simulations built from your own experience. All sessions with the team are recorded.',
  },
  {
    title: 'Up to $1,000',
    body: '$25 per session, paid after each study phase (about 1.5 to 2 months), plus a completion bonus equal to your session payments.',
  },
  {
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

export default function Study() {
  return (
    <>
      <a className="study-skip link" href="#main">
        Skip to content
      </a>
      <div className="study-wrap">
        <header className="study-top">
          <a className="link" href="/">
            Behavioral Data Science · University of Washington
          </a>
          <nav aria-label="Study">
            <a className="link" href="#who">
              Who can join
            </a>
            <a className="link" href="#qna">
              Q&amp;A calls
            </a>
            <a className="link" href="#contact">
              Contact
            </a>
          </nav>
        </header>

        <main id="main" tabIndex={-1} className="study-main">
          {/* Web blocks / Hero (Waitlist) with a Features grid aside */}
          <section className="panel panel--wash study-hero" aria-labelledby="title">
            <div className="study-hero__copy">
              <p className="t-compact-label">Paid research study · University of Washington</p>
              <h1 id="title" className="t-page-title">
                Help co-design how AI safety is evaluated
              </h1>
              <p className="t-body study-prose">
                A University of Washington study, in collaboration with Data &amp; Society and the
                Human Line Project, invites adults who use AI chatbots to help co-design how AI
                safety gets evaluated, as paid co-researchers rather than test subjects.
              </p>
              <div className="actions">
                <a className="btn btn--primary" href={SCREENER_URL}>
                  Fill out the screening survey
                </a>
                <a className="btn btn--secondary" href="#qna">
                  Join a Q&amp;A call
                </a>
              </div>
            </div>
            <div className="study-hero__aside tiles" aria-label="At a glance">
              <div className="tile tile--coral">
                <p>Up to $1,000</p>
                <p>$25 per session plus a completion bonus</p>
              </div>
              <div className="tile">
                <p>About six months</p>
                <p>Up to about two hours per week</p>
              </div>
              <div className="tile">
                <p>Fully remote</p>
                <p>US and Canada</p>
              </div>
              <div className="tile tile--coral">
                <p>Adults 18+</p>
                <p>Six months or more of AI chatbot use</p>
              </div>
            </div>
          </section>

          <div className="study-row">
            {/* Who can join: text panel */}
            <section className="panel panel--wash" id="who" aria-labelledby="who-title">
              <div className="panel__head">
                <h2 id="who-title" className="t-section-title">
                  Who can join
                </h2>
                <p className="t-body-compact">Adults who use AI chatbots.</p>
              </div>
              <div className="t-body study-prose">
                <p>
                  Adults 18+ (or older where the local age of majority is higher) in the US or
                  Canada who have used AI chatbots built on large language models, such as ChatGPT
                  or Claude, for at least six months in total, for any purpose, and who want to
                  better understand their own AI use.
                </p>
                <p>
                  This includes people who have used chatbots for emotional or mental-health
                  support, and people who feel that use has harmed them.
                </p>
              </div>
            </section>

            {/* Web blocks / Features (Steps) */}
            <section className="panel panel--wash" aria-labelledby="how-title">
              <div className="panel__head">
                <h2 id="how-title" className="t-section-title">
                  How to take part
                </h2>
                <p className="t-body-compact">Two ways in. Start with either one.</p>
              </div>
              <ol className="steps">
                <li>
                  <span>1 · Fill out the screening survey</span>
                  <span className="chip chip--coral">Take part</span>
                </li>
                <li>
                  <span>2 · Join a one-hour Q&amp;A call on Zoom</span>
                  <span className="chip">Questions first</span>
                </li>
              </ol>
              <div className="actions">
                <a className="btn btn--primary" href={SCREENER_URL}>
                  Fill out the screening survey
                </a>
              </div>
            </section>
          </div>

          {/* Web blocks / Features (Grid) */}
          <section className="panel panel--wash" aria-labelledby="what-title">
            <div className="panel__head">
              <h2 id="what-title" className="t-section-title">
                What taking part looks like
              </h2>
              <p className="t-body-compact">Six months as a paid co-researcher.</p>
            </div>
            <div className="tiles tiles--4">
              {FACTS.map((fact, index) => (
                <div className={index % 2 === 0 ? 'tile tile--coral' : 'tile'} key={fact.title}>
                  <p>{fact.title}</p>
                  <p>{fact.body}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="study-row">
            {/* Web blocks / Calls to action (Demo) */}
            <section className="panel panel--wash" id="qna" aria-labelledby="qna-title">
              <div className="panel__head">
                <h2 id="qna-title" className="t-section-title">
                  Join a Q&amp;A call
                </h2>
                <p className="t-body-compact">
                  Have questions first? Meet the research team on Zoom for one hour.
                </p>
              </div>
              <p className="t-label">Calls</p>
              <ul className="chips">
                {QNA_CALLS.map((call) => (
                  <li key={call.label} className={call.coral ? 'chip chip--coral' : 'chip'}>
                    {call.label}
                  </li>
                ))}
              </ul>
              <div className="actions">
                <a className="btn btn--primary" href={QNA_SIGNUP_URL}>
                  Sign up for a Q&amp;A call
                </a>
              </div>
              <p className="study-note">
                Sign up to get the Zoom link. Sign-up is anonymous: it asks only which call you plan
                to join.
              </p>
            </section>

            {/* Web blocks / Footer (Closing CTA) */}
            <section className="panel panel--wash" id="contact" aria-labelledby="cta-title">
              <div className="tile">
                <h2 id="cta-title" className="t-section-title">
                  Ready to take part?
                </h2>
                <p>
                  If you want to take part, fill out the screening survey. If you have questions
                  first, join one of our Q&amp;A calls.
                </p>
              </div>
              <div className="actions">
                <a className="btn btn--primary" href={SCREENER_URL}>
                  Fill out the screening survey
                </a>
                <a className="btn btn--secondary" href={QNA_SIGNUP_URL}>
                  Sign up for a Q&amp;A call
                </a>
              </div>
              <div className="tiles">
                <div className="tile tile--coral">
                  <p>Contact</p>
                  <p>
                    <a className="link" href={`mailto:${CONTACT_EMAIL}`}>
                      {CONTACT_EMAIL}
                    </a>
                  </p>
                </div>
                <div className="tile">
                  <p>Support</p>
                  <p>
                    If you are struggling right now, call or text 988 (US and Canada). In the US,
                    you can also text HOME to 741741.
                  </p>
                </div>
              </div>
            </section>
          </div>
        </main>

        <footer className="study-footer">
          <p>
            UW IRB STUDY00026398 · Principal Investigator: Jina Suh, PhD, University of Washington.
            In collaboration with Data &amp; Society and the Human Line Project.
          </p>
        </footer>
      </div>
    </>
  );
}
