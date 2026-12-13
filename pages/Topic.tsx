import { Link, useParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { topics } from '../data/topics';
import Diagram from '../components/Diagram';
import BackButton from '../components/BackButton';

export default function Topic() {
  const { topicId } = useParams();
  const reducedMotion = useReducedMotion();
  const topic = topics.find((item) => item.id === topicId);

  if (!topic) {
    return <main className="notice">مبحث پیدا نشد <Link to="/">بازگشت</Link></main>;
  }

  return (
    <motion.main
      className="themed-page topic-page"
      data-course={topic.courseId}
      initial={reducedMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={reducedMotion
        ? { duration: 0.01 }
        : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="page-back-row">
        <BackButton fallbackTo={`/course/${topic.courseId}`} label="بازگشت به فهرست جلسات" />
      </div>
      <section className="hero topic-hero">
        <div className="hero-copy">
          <label>SESSION / {topic.sessionLabel.toUpperCase()}</label>
          <h1>{topic.title} <em>{topic.sessionLabel}</em></h1>
          <p>{topic.description}</p>
          <div className="stats">
            <b>{String(topic.count).padStart(2, '0')}<small>پرسش تخصصی</small></b>
          </div>
          <Link
            className="start topic-back-course"
            to={`/course/${topic.courseId}`}
            aria-label="بازگشت به درس و فهرست جلسات"
          >
            بازگشت به درس
          </Link>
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
