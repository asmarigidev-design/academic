import { Link, useLocation, useParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Printer } from 'lucide-react';
import { findQuestion, findTopicForQuestion } from '../data/topics';
import Diagram from '../components/Diagram';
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
  const location = useLocation();
  const reducedMotion = useReducedMotion();
  const routeState = location.state as { revealOrigin?: { x: number; y: number } } | null;
  const revealOrigin = routeState?.revealOrigin;
  const revealClip = revealOrigin
    ? `circle(0px at ${revealOrigin.x}px ${revealOrigin.y}px)`
    : 'circle(0% at 50% 50%)';
  const revealOpenClip = revealOrigin
    ? `circle(150% at ${revealOrigin.x}px ${revealOrigin.y}px)`
    : 'circle(150% at 50% 50%)';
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

  return (
    <motion.div
      className="themed-page question-page"
      data-course={topic.courseId}
      initial={reducedMotion ? false : { clipPath: revealClip, opacity: 0.94 }}
      animate={{ clipPath: revealOpenClip, opacity: 1 }}
      transition={reducedMotion
        ? { duration: 0.01 }
        : { clipPath: { duration: 1.02, ease: [0.76, 0, 0.18, 1] }, opacity: { duration: 0.55 } }}
      style={{ willChange: reducedMotion ? 'auto' : 'clip-path' }}
    >
      <section className="article-head">
        <small>
          <Link to="/">خانه</Link> /
          <Link to={`/course/${topic.courseId}`}> {topic.title}</Link> /
          <Link to={`/topic/${topic.id}`}> {topic.sessionLabel}</Link> /
          پاسخ تشریحی / {id.toUpperCase()}
        </small>
        <h1>{question.title}</h1>
        <div className="en" dir="ltr">{question.en}</div>
      </section>

      <main className="article-wrap">
        <article className="article-paper">
          <div className="article-tools">
            <Link className="article-btn article-btn-secondary" to={`/topic/${topic.id}`}>
              <ArrowRight size={16} strokeWidth={1.8} />
              <span>بازگشت به فهرست پرسش‌ها</span>
            </Link>
            <button className="article-btn article-btn-primary" onClick={() => window.print()}>
              <Printer size={16} strokeWidth={1.8} />
              <span>چاپ / ذخیره PDF</span>
            </button>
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

          <div className="article-grid">
            <section className="article-box">
              <h3>روش تحلیل و پیاده‌سازی</h3>
              <RichText value={question.method || 'روش تحلیل و پیاده‌سازی باید بر اساس مسئله، کیفیت داده و معیارهای ارزیابی انتخاب شود.'} />
            </section>
            <section className="article-box">
              <h3>پاسخ انگلیسی</h3>
              <p dir="ltr" className="english-answer">{question.english}</p>
            </section>
            <section className="article-box">
              <h3>ملاحظات و محدودیت‌ها</h3>
              <p>تفسیر نتایج باید با توجه به فرض‌های روش، کیفیت داده، زمینه کاربرد، محدودیت‌های اجرایی و معیارهای ارزیابی انجام شود. از تعمیم نتیجه خارج از دامنه شواهد خودداری کنید.</p>
            </section>
          </div>

          <section className="article-section">
            <h2>منابع علمی و مستندات</h2>
            <div className="article-ref">{question.reference}</div>
            {question.referenceUrl && (
              <p className="reference-link">
                <a href={question.referenceUrl} target="_blank" rel="noreferrer">مشاهده منبع اصلی و اطلاعات کتاب‌شناختی ↗</a>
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
