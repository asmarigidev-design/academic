import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import type { MouseEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { topics } from '../data/topics';
import Diagram from '../components/Diagram';

export default function Topic() {
  const { topicId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();
  const routeState = location.state as { revealOrigin?: { x: number; y: number } } | null;
  const revealOrigin = routeState?.revealOrigin;
  const topic = topics.find((item) => item.id === topicId);

  if (!topic) {
    return <main className="notice">مبحث پیدا نشد <Link to="/">بازگشت</Link></main>;
  }

  const openQuestion = (event: MouseEvent<HTMLAnchorElement>, questionId: string) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) return;

    event.preventDefault();
    const rect = event.currentTarget.getBoundingClientRect();
    const headerBottom = document.querySelector('.site-header')?.getBoundingClientRect().bottom ?? 0;
    navigate(`/question/${questionId}`, {
      state: {
        revealOrigin: {
          x: rect.left + rect.width / 2,
          y: Math.max(0, rect.top + rect.height / 2 - headerBottom),
        },
      },
    });
  };

  const revealClip = revealOrigin
    ? `circle(0px at ${revealOrigin.x}px ${revealOrigin.y}px)`
    : 'circle(0% at 50% 50%)';
  const revealOpenClip = revealOrigin
    ? `circle(150% at ${revealOrigin.x}px ${revealOrigin.y}px)`
    : 'circle(150% at 50% 50%)';

  return (
    <motion.main
      className="themed-page topic-page"
      data-course={topic.courseId}
      initial={reducedMotion ? false : { clipPath: revealClip, opacity: 0.94 }}
      animate={{ clipPath: revealOpenClip, opacity: 1 }}
      transition={reducedMotion
        ? { duration: 0.01 }
        : { clipPath: { duration: 1.02, ease: [0.76, 0, 0.18, 1] }, opacity: { duration: 0.55 } }}
      style={{ willChange: reducedMotion ? 'auto' : 'clip-path' }}
    >
      <section className="hero topic-hero">
        <div className="hero-copy">
          <label>SESSION / {topic.sessionLabel.toUpperCase()}</label>
          <h1>{topic.title} <em>{topic.sessionLabel}</em></h1>
          <p>{topic.description}</p>
          <div className="stats">
            <b>{String(topic.count).padStart(2, '0')}<small>پرسش تخصصی</small></b>
          </div>
        </div>
        <div className="hero-graphic">
          <div className="orbit" />
          <div className="core">STUDY<br /><small>SESSION</small></div>
          <i>AR</i><i>{String(topic.count).padStart(2, '0')}</i><i>R</i>
        </div>
      </section>

      <section className="module topic-list" id="question-list">
        <div className="heading">
          <div>
            <label>QUESTIONS / {topic.englishTitle}</label>
            <h2>سؤالات {topic.sessionLabel}</h2>
            <p>{topic.title} · برای مشاهده پاسخ، روی کارت سؤال کلیک کنید.</p>
          </div>
          <b>{topic.count} QUESTIONS</b>
        </div>

        <div className="grid question-grid">
          {topic.questions.map((question, index) => (
            <motion.div
              className="question-card-reveal"
              key={question.id}
              initial={reducedMotion ? false : {
                opacity: 0,
                x: index % 2 === 0 ? 104 : -104,
                y: 26,
                rotateY: index % 2 === 0 ? -7 : 7,
                scale: 0.965,
                filter: 'blur(12px)',
              }}
              whileInView={{
                opacity: 1,
                x: 0,
                y: 0,
                rotateY: 0,
                scale: 1,
                filter: 'blur(0px)',
              }}
              viewport={{ once: true, amount: 0.2, margin: '0px 0px -7% 0px' }}
              transition={reducedMotion
                ? { duration: 0.01 }
                : {
                    duration: 0.92,
                    delay: (index % 2) * 0.055,
                    ease: [0.16, 1, 0.3, 1],
                  }}
              style={{ transformPerspective: 1200 }}
            >
              <Link
                className="question-card"
                to={`/question/${question.id}`}
                onClick={(event) => openQuestion(event, question.id)}
                aria-label={`مشاهده پاسخ تشریحی سؤال ${index + 1}: ${question.title}`}
              >
                <article className="card">
                  <Diagram question={question} />
                  <h3>{question.title}</h3>
                </article>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </motion.main>
  );
}
