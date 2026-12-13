import { Link, useNavigate, useParams } from 'react-router-dom';
import type { MouseEvent } from 'react';
import { courses, getCourseSessions } from '../data/courses';
import { topics } from '../data/topics';
import BackButton from '../components/BackButton';

const toPersianNumber = (value: number) => String(value).replace(/[0-9]/g, (digit) => '۰۱۲۳۴۵۶۷۸۹'[Number(digit)]);

export default function Course() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const course = courses.find((item) => item.id === courseId);

  if (!course) {
    return <main className="notice">درس موردنظر پیدا نشد. <Link to="/">بازگشت به فهرست درس‌ها</Link></main>;
  }

  const sessions = getCourseSessions(course, topics);
  const questionCount = sessions.reduce((sum, session) => sum + session.count, 0);

  const openSession = (event: MouseEvent<HTMLAnchorElement>, sessionId: string) => {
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
    navigate(`/topic/${sessionId}`, {
      state: {
        revealOrigin: {
          x: rect.left + rect.width / 2,
          y: Math.max(0, rect.top + rect.height / 2 - headerBottom),
        },
      },
    });
  };

  return (
    <main className="themed-page course-page" data-course={course.id}>
      <div className="page-back-row"><BackButton fallbackTo="/" label="بازگشت به فهرست درس‌ها" /></div>
      <section className="hero course-hero">
        <div className="hero-copy">
          <div className="hero-kicker">
            <span className="kicker-mark">{course.number}</span>
            <span>COURSE / {course.englishTitle.toUpperCase()}</span>
          </div>
          <h1>{course.title}</h1>
          <p>{course.description}</p>
          <div className="stats hero-stats">
            <b>{toPersianNumber(sessions.length)}<small>جلسه آموزشی</small></b>
            <b>{toPersianNumber(questionCount)}<small>پرسش تخصصی</small></b>
          </div>
          <Link className="start" to="/">بازگشت به صفحه اصلی</Link>
        </div>
      </section>

      <section className="module topic-list">
        <div className="heading">
          <div>
            <label>COURSE CONTENT / {course.englishTitle.toUpperCase()}</label>
            <h2>جلسات این درس</h2>
            <p>برای مشاهده پرسش‌ها، جلسه موردنظر را انتخاب کنید.</p>
          </div>
          <b>{toPersianNumber(sessions.length)} جلسه</b>
        </div>

        <div className="grid session-grid">
          {sessions.map((session, index) => (
            <Link className="session-card" to={`/topic/${session.id}`} key={session.id} onClick={(event) => openSession(event, session.id)}>
              <article className="card">
                <div className="session-card-top">
                  <span className="session-index">{toPersianNumber(index + 1)}</span>
                  <span>{session.sessionLabel}</span>
                  <small>{toPersianNumber(session.count)} پرسش</small>
                </div>
                <h3>سؤالات {session.sessionLabel}</h3>
                <p>{session.description}</p>
                <div className="session-card-bottom">
                  <strong>مشاهده سؤالات جلسه</strong>
                  <span aria-hidden="true">↗</span>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
