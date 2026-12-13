import { Link, useParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { findQuestion, findTopicForQuestion } from '../data/topics';
import Diagram from '../components/Diagram';
import BackButton from '../components/BackButton';
import { useEffect } from 'react';

function RichText({ value }: { value: string }) {
  const parts = value.split(/(\*\*.*?\*\*)/gs);
  return (
    <p className="rich-text">
      {parts.map((part, index) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={index}>{part.slice(2, -2)}</strong>;
        }
        return <span key={index}>{part}</span>;
      })}
    </p>
  );
}

export default function Question() {
  const { id = '' } = useParams();
  const reducedMotion = useReducedMotion();
  const question = findQuestion(id);
  const topic = findTopicForQuestion(id);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [id]);

  useEffect(() => {
    document.title = question ? `${question.title} | پاسخ تشریحی` : 'پاسخ تشریحی';
  }, [question]);

  if (!question || !topic) {
    return <main className="notice">پرسش پیدا نشد <Link to="/">بازگشت</Link></main>;
  }

  const isDirectPdf = /\.pdf(?:[?#]|$)|\/pdf(?:[?#]|$)|type=pdf/i.test(question.referenceUrl || '');

  return (
    <motion.div
      className="themed-page question-page"
      data-course={topic.courseId}
      initial={reducedMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={reducedMotion
        ? { duration: 0.01 }
        : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
    >
      <section className="article-head">
        <small>
          <Link to="/">خانه</Link> /
          <Link to={`/course/${topic.courseId}`}> {topic.title}</Link> /
          <Link to={`/topic/${topic.id}`}> {topic.sessionLabel}</Link> /
          پاسخ تشریحی / {id.toUpperCase()}
        </small>
        <h1>{question.title}</h1>
        {question.en && <div className="en" dir="ltr">{question.en}</div>}
      </section>

      <main className="article-wrap">
        <article className="article-paper">
          <div className="article-tools">
            <BackButton fallbackTo={`/topic/${topic.id}`} label="بازگشت به فهرست پرسش‌ها" className="article-btn article-btn-secondary" />
          </div>

          <figure className="article-figure">
            <Diagram question={question} />
          </figure>

          <section className="article-section">
            <h2>پاسخ کوتاه و کامل</h2>
            <RichText value={question.summary} />
          </section>

          <section className="article-section">
            <h2>پاسخ تشریحی و جامع</h2>
            <RichText value={question.explanation || question.summary} />
          </section>

          {(question.method || question.english || question.notes) && (
            <div className="article-grid">
              {question.method && (
                <section className="article-box">
                  <h3>روش تحلیل و پیاده‌سازی</h3>
                  <RichText value={question.method} />
                </section>
              )}
              {question.notes && (
                <section className="article-box article-notes-box">
                  <h3>ملاحظات و محدودیت‌های فنی</h3>
                  <RichText value={question.notes} />
                </section>
              )}
              {question.english && (
                <section className="article-box">
                  <h3>پاسخ انگلیسی</h3>
                  <p dir="ltr" className="english-answer">{question.english}</p>
                </section>
              )}
            </div>
          )}

          <section className="article-section">
            <h2>منابع علمی و مستندات</h2>
            <div className="article-ref">{question.reference}</div>
            {question.referenceUrl && (
              <p className="reference-link">
                <a href={question.referenceUrl} target="_blank" rel="noreferrer">{isDirectPdf ? 'دریافت مستقیم فایل PDF منبع' : 'مشاهده منبع علمی'} ↗</a>
              </p>
            )}
            {question.quote && (
              <div className="article-quote-block">
                <h3>نقل‌قول دقیق انگلیسی</h3>
                <blockquote className="article-quote">{question.quote}</blockquote>
                <h3>ترجمه فارسی نقل‌قول</h3>
                <p>{question.quote_fa}</p>
              </div>
            )}
          </section>
        </article>
      </main>
    </motion.div>
  );
}
