import PageHeading from '@/components/page-heading';

// UW Qualtrics: screening survey (Screening Survey v4) and the anonymous Q&A call sign-up.
const SCREENER_URL = 'https://uwashington.qualtrics.com/jfe/form/SV_cOMk4Odj2uwH1QO';
const QNA_SIGNUP_URL = 'https://uwashington.qualtrics.com/jfe/form/SV_78qGMorpWL8nSZM';
const CONTACT_EMAIL = 'advaitmb@uw.edu';

const QNA_CALLS = [
  { date: 'Thursday, December 17, 2026', time: '10:00–11:00 AM Pacific' },
  { date: 'Saturday, December 19, 2026', time: '1:00–2:00 PM Pacific' },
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
      <PageHeading
        eyebrow="Research study · University of Washington"
        title="Help co-design how AI safety is evaluated"
      >
        A University of Washington study, in collaboration with Data &amp; Society and the Human
        Line Project, invites adults who use AI chatbots to help co-design how AI safety gets
        evaluated, as paid co-researchers rather than test subjects.
      </PageHeading>

      <div className="study-layout">
        <div className="study-main">
          <section className="study-actions" aria-labelledby="take-part">
            <h2 id="take-part">Take part</h2>
            <p>
              If you want to take part, fill out the screening survey. If you have questions first,
              join one of our Q&amp;A calls.
            </p>
            <div className="study-buttons">
              <a className="button" href={SCREENER_URL}>
                Fill out the screening survey
                <span aria-hidden="true">↗</span>
              </a>
              <a className="button button-outline" href="#qna">
                Join a Q&amp;A call
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </section>

          <section className="study-section" aria-labelledby="who">
            <h2 id="who">Who can join</h2>
            <p>
              Adults 18+ (or older where the local age of majority is higher) in the US or Canada
              who have used AI chatbots built on large language models, such as ChatGPT or Claude,
              for at least six months in total, for any purpose, and who want to better understand
              their own AI use. This includes people who have used chatbots for emotional or
              mental-health support, and people who feel that use has harmed them.
            </p>
          </section>

          <section className="study-section" aria-labelledby="what">
            <h2 id="what">What taking part looks like</h2>
            <ul className="study-facts">
              <li>
                <strong>Time.</strong> About six months, up to about two hours per week, fully
                remote, on a schedule the group shapes together.
              </li>
              <li>
                <strong>Activities.</strong> Interviews, workshops, a diary, short at-home tasks, a
                private online community for the group, and reviewing AI simulations built from your
                own experience. All sessions with the team are recorded.
              </li>
              <li>
                <strong>Pay.</strong> $25 per session, paid after each study phase (about 1.5 to 2
                months), plus a completion bonus equal to your session payments, up to $1,000 in
                total.
              </li>
              <li>
                <strong>Your choice.</strong> Taking part is voluntary and confidential. Your
                answers go only to the research team.
              </li>
            </ul>
          </section>

          <section className="study-section" id="qna" aria-labelledby="qna-title">
            <h2 id="qna-title">Q&amp;A calls</h2>
            <p>
              Have questions first? Join a one-hour Q&amp;A call on Zoom with the research team.
              Sign up for a call to get the Zoom link. Sign-up is anonymous.
            </p>
            <ul className="study-calls">
              {QNA_CALLS.map((call) => (
                <li key={call.date}>
                  <span className="study-call-date">{call.date}</span>
                  <span className="study-call-time">{call.time}</span>
                </li>
              ))}
            </ul>
            <a className="button" href={QNA_SIGNUP_URL}>
              Sign up for a Q&amp;A call
              <span aria-hidden="true">↗</span>
            </a>
          </section>

          <section className="study-section" aria-labelledby="contact">
            <h2 id="contact">Contact</h2>
            <p>
              Questions about the study:{' '}
              <a className="text-link" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
            </p>
            <p className="study-meta">
              UW IRB STUDY00026398 · Principal Investigator: Jina Suh, PhD, University of
              Washington. In collaboration with Data &amp; Society and the Human Line Project.
            </p>
            <p className="study-support">
              If you are struggling right now, support is available. In the US and Canada, call or
              text 988 (Suicide and Crisis Lifeline). In the US, you can also text HOME to 741741
              (Crisis Text Line).
            </p>
          </section>
        </div>

        <aside className="study-flyer" aria-label="Study flyer">
          <a href="/pse/pse-flyer-letter.png">
            <img
              src="/pse/pse-flyer-letter.png"
              width="816"
              height="1056"
              alt="Study flyer: Help co-design how AI safety is evaluated. A University of Washington study with Data & Society and the Human Line Project, with eligibility, time, activities, pay, the screening survey and the Q&A call dates."
            />
          </a>
          <p>
            Download the flyer:{' '}
            <a className="text-link" href="/pse/pse-flyer-letter.png">
              letter size
            </a>{' '}
            ·{' '}
            <a className="text-link" href="/pse/pse-flyer-square.png">
              square
            </a>
          </p>
        </aside>
      </div>
    </>
  );
}
