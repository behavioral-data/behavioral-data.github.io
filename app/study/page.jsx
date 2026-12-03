// PSE recruitment flyer. This page is the flyer: HLP shares its link with the share message.
// Design: Figma page "Web flyer (study page)", frames "Study page – Desktop 1280" and
// "Study page – Phone 390". Styles are in study.css.

// UW Qualtrics: screening survey (Screening Survey v4) and the anonymous Q&A call sign-up.
const SCREENER_URL = 'https://uwashington.qualtrics.com/jfe/form/SV_cOMk4Odj2uwH1QO';
const QNA_SIGNUP_URL = 'https://uwashington.qualtrics.com/jfe/form/SV_78qGMorpWL8nSZM';
const CONTACT_EMAIL = 'advaitmb@uw.edu';

const QNA_CALLS = [
  'Thursday, December 17, 10–11 AM Pacific',
  'Saturday, December 19, 1–2 PM Pacific',
];
const QNA_CALLS_SHORT = 'Thu Dec 17, 10–11 AM PT or Sat Dec 19, 1–2 PM PT';

const FACTS = [
  { value: 'Up to $1,000', detail: '$25 per session plus a completion bonus' },
  { value: 'About 6 months', detail: 'Up to about two hours a week' },
  { value: 'Fully remote', detail: 'On Zoom, from the US or Canada' },
  { value: 'Confidential', detail: 'Your answers go only to the research team' },
];

// Full logos on wide screens, marks only on phones (see .logos--full and .logos--marks).
const LOGOS = [
  {
    name: 'University of Washington',
    full: { src: '/study/uw-logo.png', width: 254, height: 20 },
    mark: { src: '/study/uw-mark.png', width: 24, height: 16 },
  },
  {
    name: 'Behavioral Data Science',
    href: '/',
    full: { src: '/study/bdata-logo.png', width: 224, height: 25 },
    mark: { src: '/study/bdata-mark.png', width: 26, height: 26 },
  },
  {
    name: 'CoralMind',
    full: { src: '/study/coralmind-logo.svg', width: 105, height: 25 },
    mark: { src: '/study/coralmind-mark.svg', width: 22, height: 22 },
  },
];

export const metadata = {
  title: 'Help co-design how AI safety is evaluated',
  description:
    'A paid University of Washington research study for adults in the US and Canada who have used AI chatbots, like ChatGPT or Claude, for six months or more.',
  alternates: { canonical: '/study/' },
};

function LogoRow({ variant }) {
  return (
    <div className={`logos logos--${variant}`}>
      {LOGOS.map((logo) => {
        const image = logo[variant];
        const img = (
          <img src={image.src} width={image.width} height={image.height} alt={logo.name} />
        );
        return logo.href ? (
          <a key={logo.name} href={logo.href}>
            {img}
          </a>
        ) : (
          <span key={logo.name}>{img}</span>
        );
      })}
    </div>
  );
}

function DetailRow({ id, question, children }) {
  return (
    <div className="row" id={id}>
      <h3 className="row__question">{question}</h3>
      <div className="row__answer">{children}</div>
    </div>
  );
}

export default function Study() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="page">
        <header className="topbar">
          <LogoRow variant="full" />
          <LogoRow variant="mark" />
          <nav className="nav" aria-label="Study">
            <a href="#details">Details</a>
            <a href="#qna">Q&amp;A calls</a>
            <span className="nav__contact">
              Contact: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </span>
          </nav>
        </header>

        <main id="main" tabIndex={-1}>
          <section className="poster faded-art" aria-labelledby="title">
            <div className="poster__body">
              <h1 id="title" className="poster__title">
                Help co-design how AI safety is evaluated
              </h1>
              <p className="poster__lede">
                A paid University of Washington research study for adults in the US and Canada who
                have used AI chatbots, like ChatGPT or Claude, for six months or more. You join as a
                co-researcher, not a test subject.
              </p>
              <dl className="facts">
                {FACTS.map((fact) => (
                  <div className="fact" key={fact.value}>
                    <dt className="fact__value">{fact.value}</dt>
                    <dd className="fact__detail">{fact.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="poster__actions">
              <a className="tab tab--main" href={SCREENER_URL}>
                <span className="tab__kicker">Want to take part?</span>
                <span className="tab__action">Fill out the screening survey</span>
                <span className="tab__note">The first step to join</span>
              </a>
              <a className="tab tab--outline" href={QNA_SIGNUP_URL}>
                <span className="tab__kicker">Questions first?</span>
                <span className="tab__action">Join a one-hour Q&amp;A call</span>
                <span className="tab__note">{QNA_CALLS_SHORT}</span>
              </a>
            </div>
          </section>

          <section className="details" id="details" aria-labelledby="details-title">
            <h2 id="details-title" className="details__title">
              The details
            </h2>
            <DetailRow question="Who can join?">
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
            </DetailRow>
            <DetailRow question="What will I do?">
              <p>
                You work with a small group of paid co-researchers to help redesign how AI safety is
                evaluated: interviews, workshops, a diary, short at-home tasks, a private online
                community for the group, and reviewing AI simulations built from your own
                experience.
              </p>
              <p>All sessions with the team are recorded.</p>
            </DetailRow>
            <DetailRow question="How much time?">
              <p>
                About six months, up to about two hours per week. It is fully remote, on a schedule
                the group shapes together.
              </p>
            </DetailRow>
            <DetailRow question="How am I paid?">
              <p>
                $25 per session, paid after each study phase (about 1.5 to 2 months), plus a
                completion bonus equal to your session payments. The total is up to $1,000.
              </p>
            </DetailRow>
            <DetailRow question="Is it voluntary and private?">
              <p>Taking part is voluntary. Your answers go only to the research team.</p>
            </DetailRow>
            <DetailRow id="qna" question="Can I ask questions first?">
              <p>Yes. Meet the research team on Zoom for one hour, at either time.</p>
              <ul className="chips" aria-label="Q&A call times">
                {QNA_CALLS.map((call) => (
                  <li className="chip" key={call}>
                    {call}
                  </li>
                ))}
              </ul>
              <p>
                Sign up to get the Zoom link. Sign-up is anonymous: it asks only which call you plan
                to join.
              </p>
              <div>
                <a className="btn btn--secondary" href={QNA_SIGNUP_URL}>
                  Sign up for a Q&amp;A call
                </a>
              </div>
            </DetailRow>
            <DetailRow question="Who runs the study?">
              <p>
                The University of Washington, in collaboration with Data &amp; Society and the Human
                Line Project. The Principal Investigator is Jina Suh, PhD.
              </p>
            </DetailRow>
          </section>

          <section className="closing faded-art" aria-labelledby="closing-title">
            <div className="closing__text">
              <h2 id="closing-title" className="closing__title">
                Ready to take part?
              </h2>
              <p>
                Fill out the screening survey. If you have questions first, join a Q&amp;A call or
                email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
              </p>
            </div>
            <div className="closing__actions">
              <a className="btn btn--primary" href={SCREENER_URL}>
                Fill out the screening survey
              </a>
              <a className="btn btn--outline" href={QNA_SIGNUP_URL}>
                Sign up for a Q&amp;A call
              </a>
            </div>
          </section>
        </main>

        <footer className="footer">
          <p>
            If you are struggling right now, call or text 988 (US and Canada). In the US, you can
            also text HOME to 741741.
          </p>
          <p className="footer__irb">UW IRB STUDY00026398</p>
        </footer>
      </div>
    </>
  );
}
