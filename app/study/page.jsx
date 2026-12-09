// PSE recruitment flyer. This page is the flyer: HLP shares its link with the share message.
// Design: Figma page "Web flyer (study page)", frames "Study page – Desktop 1280" and
// "Study page – Phone 390". Styles are in study.css.
// Copy: Notion doc "Study page copy draft (Dec 5)" in PSE Docs. Change the copy there first.

// UW Qualtrics: screening survey and the anonymous Q&A call sign-up.
const SCREENER_URL = 'https://uwashington.qualtrics.com/jfe/form/SV_cOMk4Odj2uwH1QO';
const QNA_SIGNUP_URL = 'https://uwashington.qualtrics.com/jfe/form/SV_78qGMorpWL8nSZM';
const CONTACT_EMAIL = 'advaitmb@uw.edu';

// Study schedule (PSE Study Canon): the screener closes Jan 9, the consent deadline is Jan 16,
// the welcome meeting is the last week of January, and Phase 1 starts the week of Feb 1.
const SCREENER_CLOSES = 'January 9, 2027';
const CONSENT_DEADLINE = 'January 16';
const STUDY_START = 'early February 2027';

const TITLE = 'Co-design how AI chatbots are tested for safety and understand your own AI use';
const APPS = 'ChatGPT, Claude, Gemini, Grok or Character.AI';

const QNA_CALLS = [
  'Thursday, December 17, 10–11 AM Pacific (1–2 PM Eastern)',
  'Saturday, December 19, 1–2 PM Pacific (4–5 PM Eastern)',
];
const QNA_CALLS_SHORT = [
  'Thu Dec 17, 10–11 AM PT (1–2 PM ET)',
  'Sat Dec 19, 1–2 PM PT (4–5 PM ET)',
];

const VAULT = 'your vault, a private space only you can see';

const FACTS = [
  { value: 'Up to $1,000', detail: '$25 per session plus a completion bonus' },
  { value: 'Starts Feb 2027', detail: 'Up to six months, about 20 paid sessions' },
  { value: 'Fully remote', detail: 'On Zoom, from the US or Canada' },
  {
    value: 'Private',
    detail: `Your past AI conversations stay in ${VAULT}. We only see the parts you choose to share.`,
  },
];

const NEEDS = [
  'be an adult in the US or Canada who’s used AI chatbots for at least six months in total (a couple of months less is fine, this is a rough guide)',
  'read and speak English',
  'have a laptop or desktop computer and a reliable internet connection',
  `have your past conversations in ${APPS} that you can still open`,
  'be able to set aside 1–2 hours every week until the study ends (no more than six months)',
];

// Full logos on wide screens, marks only on phones (see .logos--full and .logos--marks).
// PSE is a UW study: partner and company logos do not appear here.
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
];

export const metadata = {
  title: TITLE,
  description: `${TITLE}. A paid University of Washington study for adults in the US and Canada.`,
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
                {TITLE}
              </h1>
              <p className="poster__lede">
                We’re looking for people who want to understand their past and present AI use and
                help shape how AI chatbots are tested for safety. It’s a paid University of
                Washington study for adults in the US and Canada who’ve used chatbots for at least
                six months in total.
              </p>
              <dl className="facts">
                {FACTS.map((fact) => (
                  <div className="fact" key={fact.value}>
                    <dt className="fact__value">{fact.value}</dt>
                    <dd className="fact__detail">{fact.detail}</dd>
                  </div>
                ))}
              </dl>
              <div className="needs">
                <h2 id="needs-title" className="needs__title">
                  To take part, you’ll need to:
                </h2>
                <ul className="needs__list" aria-labelledby="needs-title">
                  {NEEDS.map((need) => (
                    <li key={need}>{need}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="poster__actions">
              <a className="tab tab--main" href={SCREENER_URL}>
                <span className="tab__kicker">Want to take part?</span>
                <span className="tab__action">Fill out the screening survey</span>
                <span className="tab__note">Open until {SCREENER_CLOSES}</span>
              </a>
              <a className="tab tab--outline" href={QNA_SIGNUP_URL}>
                <span className="tab__kicker">Questions first?</span>
                <span className="tab__action">Join a one-hour Q&amp;A call</span>
                <span className="tab__note">
                  {QNA_CALLS_SHORT.map((call) => (
                    <span className="tab__line" key={call}>
                      {call}
                    </span>
                  ))}
                </span>
              </a>
            </div>
          </section>

          <section className="details" id="details" aria-labelledby="details-title">
            <h2 id="details-title" className="details__title">
              The details
            </h2>
            <DetailRow question="Who can join?">
              <p>
                Adults in the US or Canada who’ve used AI chatbots for at least six months in total
                (a couple of months less is fine, this is a rough guide), and who have past
                conversations in {APPS}. We’re looking for people who want to understand their own
                AI use, past and present, and work out what healthy AI use looks like for them.
                You’ll also help shape how AI chatbots are tested for safety.
              </p>
              <p>
                Whether your experiences with AI have been helpful, harmful or mixed, you’re welcome
                here. That includes any kind of use, like advice, companionship, emotional support,
                work or school, or personal projects.
              </p>
            </DetailRow>
            <DetailRow question="What will I do?">
              <p>
                <strong>Understand your own AI use.</strong> First, you’ll download your past
                conversations from the chatbot apps you’ve used and add them to your vault, a
                private space in our study tool that only you can see. Look back at the AI
                conversations that mattered to you through at-home tasks, one-on-one sessions, group
                sessions and weekly reflections. Together, we’ll build a persona of you, which is a
                short sketch of how you talk with chatbots. You’ll use this persona in our tool to
                simulate conversations between “you” and a chatbot, and tell us whether they match
                your real experiences. These simulation-based exercises will help you reflect on
                your experiences, and help all of us work out how AI chatbots should be tested.
              </p>
              <p>
                <strong>Help shape how AI chatbots are tested.</strong> Through the study, you’ll
                define, in your own words, what healthy AI use looks like for you and what helps or
                harms you, and check whether today’s safety tests pick up what matters to you. You
                will work with a small group of paid co-researchers on how AI chatbots should be
                tested.
              </p>
              <p>
                There are about 20 paid sessions. Most are on Zoom, and some are at-home tasks.
                We’ll also stay in touch through a private Discord group for the study, so you’ll
                need a free Discord account.
              </p>
            </DetailRow>
            <DetailRow question="How much time?">
              <p>
                We’ll have a welcome meeting with the whole group in the last week of January, and
                the sessions start in {STUDY_START}. The study runs for no more than six months,
                with about 20 paid sessions, and takes 1–2 hours a week. Some of that time, like the
                weekly reflections, is unpaid. It’s fully remote, and the group shapes the schedule
                together.
              </p>
            </DetailRow>
            <DetailRow question="How am I paid?">
              <p>
                You get $25 for each session you complete, paid as an e-gift card after each study
                phase (about every 1.5 to 2 months). When you finish the study, you also get a bonus
                equal to your session payments. That’s up to $1,000 in total.
              </p>
            </DetailRow>
            <DetailRow question="Is it voluntary and private?">
              <p>
                Taking part is voluntary, and you can stop at any time. Your past AI conversations
                stay in {VAULT}, and we only see the parts you choose to share. Sessions are
                recorded, and the recordings stay only with the research team.
              </p>
            </DetailRow>
            <DetailRow question="What happens next?">
              <p>
                Fill out the screening survey by {SCREENER_CLOSES}. We only have a small number of
                spots, and we’re looking for a mix of ages, backgrounds and experiences. If you’re
                selected, we’ll email you shortly after January 9 with the consent information, and
                you’ll have until {CONSENT_DEADLINE} to decide. Either way, we’ll let you know.
              </p>
            </DetailRow>
            <DetailRow id="qna" question="Can I ask questions first?">
              <p>Yes! Come meet the research team on Zoom for an hour, at either of these times:</p>
              <ul className="chips" aria-label="Q&A call times">
                {QNA_CALLS.map((call) => (
                  <li className="chip" key={call}>
                    {call}
                  </li>
                ))}
              </ul>
              <p>
                Sign up to get the Zoom link. Sign-up is anonymous and only asks which call you plan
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
                A research team at the University of Washington, in collaboration with Data &amp;
                Society, the Human Line Project and CoralMind.
              </p>
            </DetailRow>
          </section>

          <section className="closing faded-art" aria-labelledby="closing-title">
            <div className="closing__text">
              <h2 id="closing-title" className="closing__title">
                Want to look back on your AI use and help shape how AI chatbots are tested for
                safety?
              </h2>
              <p>
                Fill out the screening survey by {SCREENER_CLOSES}. Have questions first? Join a
                Q&amp;A call or email us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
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
            If you’re going through a crisis right now, please look after yourself first and wait to
            apply.
          </p>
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
