import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  Cpu,
  Database,
  Network,
  Search,
  X,
  Home as HomeIcon,
  Layers,
} from 'lucide-react';
import type { CSSProperties, MouseEvent } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from 'framer-motion';
import { courses, getCourseSessions } from '../data/courses';
import { topics } from '../data/topics';
import type { Course } from '../data/courses';

const courseVisuals: Record<string, {
  title: string;
  subtitle: string;
  start: string;
  end: string;
  icon: typeof Cpu;
}> = {
  cps: {
    title: 'سامانه‌های هوشمند',
    subtitle: 'از حسگر تا تصمیم',
    start: '#0F0406',
    end: '#651926',
    icon: Cpu,
  },
  'research-methods': {
    title: 'از موضوع تا مسئله',
    subtitle: 'روش‌شناسی پژوهش',
    start: '#462831',
    end: '#4B3D46',
    icon: Search,
  },
  'big-data': {
    title: 'معماری داده‌های بزرگ',
    subtitle: 'پردازش در مقیاس وسیع',
    start: '#160508',
    end: '#721827',
    icon: Database,
  },
  'social-networks': {
    title: 'ساختار و رفتار شبکه',
    subtitle: 'پیوند، انتشار، یادگیری',
    start: '#95929C',
    end: '#E2DDE3',
    icon: Network,
  },
};

const displayTitles: Record<string, string> = {
  cps: 'سامانه‌های سایبرفیزیکی',
  'research-methods': 'روش تحقیق',
  'big-data': 'تحلیل کلان داده‌ها',
  'social-networks': 'شبکه‌های اجتماعی',
};

const toFa = (value: number) => value.toLocaleString('fa-IR');
const clampCourseIndex = (index: number) => Math.min(courses.length - 1, Math.max(0, index));

function CoverArtwork({ course, large = false }: { course: Course; large?: boolean }) {
  const visual = courseVisuals[course.id] ?? {
    title: course.title,
    subtitle: course.englishTitle,
    start: '#0F0406',
    end: '#651926',
    icon: BookOpen,
  };
  const Icon = visual.icon;
  const style = {
    '--cover-start': visual.start,
    '--cover-end': visual.end,
  } as CSSProperties;

  return (
    <div
      className={`course-cover-art ${large ? 'course-cover-art-large' : ''} cover-${course.id}`}
      style={style}
    >
      <div className="cover-grid-lines" />
      <div className="cover-orbit cover-orbit-one" />
      <div className="cover-orbit cover-orbit-two" />
      <div className="cover-topline">
        <span>ACADEMIC REFERENCE</span>
        <span>{course.number}</span>
      </div>
      <div className="cover-artwork-symbol">
        <Icon strokeWidth={1.15} />
      </div>
      <div className="cover-title-block">
        <span>{visual.subtitle}</span>
        <strong>{visual.title}</strong>
        <small>{displayTitles[course.id] ?? course.title}</small>
      </div>
      <div className="cover-bottomline">
        <span>POSTGRADUATE SERIES</span>
        <b>AR / {course.number}</b>
      </div>
    </div>
  );
}

export default function Home() {
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(0);
  const [bookAnimationKey, setBookAnimationKey] = useState(0);
  const [hoveredBookIndex, setHoveredBookIndex] = useState<number | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [openClip, setOpenClip] = useState('inset(42% 42% 42% 42% round 8px)');
  const [openOrigin, setOpenOrigin] = useState('50% 50%');
  const bookRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const reducedMotion = useReducedMotion();

  const activeCourse = courses[activeIndex];
  const activeVisual = courseVisuals[activeCourse.id] ?? courseVisuals.cps;
  const activeSessions = useMemo(
    () => getCourseSessions(activeCourse, topics),
    [activeCourse],
  );
  const activeQuestionCount = activeSessions.reduce((sum, session) => sum + session.count, 0);
  // One selected course book is shown at a time. Every course selection
  // retriggers the book's entrance from the bottom and its spine-to-front turn.
  const navigateTo = (courseIndex: number) => {
    setActiveIndex(clampCourseIndex(courseIndex));
    setBookAnimationKey((current) => current + 1);
    setHoveredBookIndex(null);
  };

  const navigateCourse = (direction: number) => {
    setActiveIndex((current) => clampCourseIndex(current + direction));
    setBookAnimationKey((current) => current + 1);
    setHoveredBookIndex(null);
  };

  useEffect(() => {
    if (!detailOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDetailOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [detailOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (detailOpen) return;
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        navigateCourse(1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        navigateCourse(-1);
      } else if (event.key === 'Enter' && document.activeElement === document.body) {
        setDetailOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [detailOpen]);

  // Every session opened from the home-page book sheet carries the clicked
  // card's position into Topic.tsx, so all four courses use the same
  // origin-aware circular reveal instead of relying on a route-specific path.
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

  const openCourse = (courseIndex = activeIndex, clickedBook?: HTMLButtonElement | null) => {
    const selectedBook = clickedBook ?? bookRefs.current[courseIndex];
    if (selectedBook) {
      const rect = selectedBook.getBoundingClientRect();
      const top = Math.max(0, rect.top);
      const right = Math.max(0, window.innerWidth - rect.right);
      const bottom = Math.max(0, window.innerHeight - rect.bottom);
      const left = Math.max(0, rect.left);
      setOpenClip(`inset(${top}px ${right}px ${bottom}px ${left}px round 7px)`);
      setOpenOrigin(`${rect.left + rect.width / 2}px ${rect.top + rect.height / 2}px`);
    }
    setActiveIndex(clampCourseIndex(courseIndex));
    setHoveredBookIndex(null);
    setDetailOpen(true);
  };




  return (
    <main className="library-home">
      <section className="library-intro">
        <div className="library-eyebrow">
          <span className="library-eyebrow-mark"><Layers size={14} /></span>
          <span>ACADEMIC REFERENCE / RESEARCH COLLECTION</span>
        </div>
        <h1>مرجع تخصصی <em>مطالعات مهندسی نرم‌افزار</em></h1>
        <p>مجموعه‌ای منسجم از مباحث سامانه‌های سایبرفیزیکی، روش تحقیق، تحلیل کلان داده‌ها و شبکه‌های اجتماعی؛ همراه با جلسات آموزشی، پرسش‌های تخصصی و پاسخ‌های مستند.</p>
      </section>

      <nav className="library-course-tabs" aria-label="انتخاب درس">
        {courses.map((course, index) => (
          <button
            type="button"
            key={course.id}
            className={index === activeIndex ? 'is-active' : ''}
            aria-pressed={index === activeIndex}
            onClick={() => navigateTo(index)}
          >
            {index === activeIndex && (
              <motion.span
                className="course-tab-indicator"
                layoutId="course-tab-indicator"
                transition={reducedMotion ? { duration: 0.01 } : { type: 'spring', stiffness: 420, damping: 34 }}
              />
            )}
            <span className="course-tab-number">{course.number}</span>
            <span className="course-tab-label">{displayTitles[course.id] ?? course.title}</span>
          </button>
        ))}
      </nav>

      <div
        className="shelf-stage"
        aria-label="قفسه کتاب‌های مرجع علمی"
        onPointerLeave={() => setHoveredBookIndex(null)}
      >
        <AnimatePresence mode="wait">
          <motion.div
            className="book-anchor single-book-anchor"
            key={`${activeCourse.id}-${bookAnimationKey}`}
            initial={reducedMotion
              ? { y: 0, opacity: 1, scale: 1 }
              : { y: 245, opacity: 0, scale: 0.82, filter: 'blur(13px)', rotateX: 12 }}
            animate={{ y: 0, opacity: 1, scale: 1, filter: 'blur(0px)', rotateX: 0 }}
            exit={reducedMotion
              ? { y: 0, opacity: 0 }
              : { y: 170, opacity: 0, scale: 0.9, filter: 'blur(8px)', rotateX: -7 }}
            transition={reducedMotion
              ? { duration: 0.01 }
              : {
                  y: { type: 'spring', stiffness: 72, damping: 17, mass: 1.0 },
                  scale: { type: 'spring', stiffness: 82, damping: 18, mass: 0.9 },
                  opacity: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
                  filter: { duration: 0.72, ease: 'easeOut' },
                  rotateX: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
                }}
          >
            <motion.div
              className="book-magic-aura"
              aria-hidden="true"
              initial={reducedMotion ? { opacity: 0.35, scale: 1 } : { opacity: 0, scale: 0.55, rotate: -18 }}
              animate={{ opacity: 0.92, scale: 1, rotate: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.7, rotate: 18 }}
              transition={reducedMotion
                ? { duration: 0.01 }
                : { duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
              style={{ '--magic-color': activeVisual.end } as CSSProperties}
            />
            <motion.button
              ref={(element) => { bookRefs.current[activeIndex] = element; }}
              type="button"
              className={`shelf-book single-shelf-book ${hoveredBookIndex === activeIndex ? 'is-hovered' : ''}`}
              aria-label={`بازکردن درس ${displayTitles[activeCourse.id] ?? activeCourse.title}`}
              onClick={(event) => openCourse(activeIndex, event.currentTarget)}
              onPointerEnter={(event) => {
                if (event.pointerType === 'mouse') setHoveredBookIndex(activeIndex);
              }}
              onPointerLeave={() => {
                setHoveredBookIndex(null);
              }}
              initial={reducedMotion
                ? { rotateY: 0, rotateX: 0, rotateZ: 0, scale: 1 }
                : { rotateY: 94, rotateX: 9, rotateZ: -6, scale: 0.86 }}
              animate={{
                rotateY: 0,
                rotateX: 0,
                rotateZ: 0,
                y: 0,
                z: 12,
                scale: 1,
              }}
              transition={reducedMotion
                ? { duration: 0.01 }
                : {
                    rotateY: { type: 'spring', stiffness: 72, damping: 17, mass: 0.88 },
                    rotateX: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
                    rotateZ: { duration: 0.92, ease: [0.16, 1, 0.3, 1] },
                  }}
              style={{ zIndex: 40 }}
              whileTap={reducedMotion ? undefined : { scale: 0.985 }}
            >
              <div
                className="book-object"
                style={{
                  '--book-spine-color': activeVisual.start,
                  '--book-edge-color': activeVisual.end,
                } as CSSProperties}
              >
                <div className="book-top-face" />
                <div className="book-bottom-face" />
                <div className="book-pages-face" />
                <div className="book-spine-face">
                  <span className="book-spine-title">{displayTitles[activeCourse.id] ?? activeCourse.title}</span>
                  <b>{activeCourse.number}</b>
                  <small>AR</small>
                </div>
                <div className="book-front-face">
                  <CoverArtwork course={activeCourse} />
                </div>
              </div>
            </motion.button>
          </motion.div>
        </AnimatePresence>

      </div>

      <div className="shelf-caption" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            className="shelf-caption-copy"
            key={activeCourse.id}
            initial={reducedMotion ? false : { y: 25, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ y: 0, clipPath: 'inset(0 0 0% 0)' }}
            exit={reducedMotion ? undefined : { y: -25, clipPath: 'inset(100% 0 0 0)' }}
            transition={{ duration: reducedMotion ? 0.01 : 0.56, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <span>{activeCourse.englishTitle.toUpperCase()} / {activeCourse.number}</span>
            <h2>{displayTitles[activeCourse.id] ?? activeCourse.title}</h2>
            <p>
              {toFa(activeSessions.length)} جلسه آموزشی
              <i />
              {toFa(activeQuestionCount)} پرسش تخصصی
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="library-bottomline">
        <span>۴ درس · ۶ جلسه · ۴۲ پرسش</span>
        <span>برای مشاهده محتوای درس، روی جلد کتاب کلیک کنید</span>
        <button type="button" onClick={() => openCourse()}>مشاهده جلسه‌ها <ArrowLeft size={13} /></button>
      </div>

      <AnimatePresence>
        {detailOpen && (
          <motion.div
            className="course-detail-sheet"
            data-course={activeCourse.id}
            role="dialog"
            aria-modal="true"
            aria-labelledby="course-detail-title"
            initial={{ clipPath: openClip, rotate: -4.5 }}
            animate={{ clipPath: 'inset(0px 0px 0px 0px round 0px)', rotate: 0 }}
            exit={{ clipPath: openClip, rotate: -4.5 }}
            transition={reducedMotion
              ? { duration: 0.01 }
              : { duration: 0.88, ease: [0.76, 0, 0.18, 1] }}
            style={{
              transformOrigin: openOrigin,
              '--detail-accent': activeVisual.end,
              '--detail-deep': activeVisual.start,
            } as CSSProperties}
          >
            <div className="detail-topbar">
              <Link to="/" className="detail-brand" onClick={() => setDetailOpen(false)}>
                <span>AR</span>
                <b>ACADEMIC REFERENCE</b>
              </Link>
              <span className="detail-edition">POSTGRADUATE SOFTWARE ENGINEERING</span>
              <button type="button" className="detail-close" onClick={() => setDetailOpen(false)}>
                <span>بستن</span><X size={17} />
              </button>
            </div>

            <div className="detail-layout">
              <div className="detail-copy">
                <button
                  type="button"
                  className="detail-home-button"
                  onClick={() => setDetailOpen(false)}
                  aria-label="بازگشت به صفحه اصلی"
                >
                  <ArrowLeft size={15} />
                  <span>بازگشت به صفحه اصلی</span>
                </button>
                <motion.div
                  initial={reducedMotion ? false : { y: 22, clipPath: 'inset(0 0 100% 0)' }}
                  animate={{ y: 0, clipPath: 'inset(0 0 0% 0)' }}
                  transition={{ duration: reducedMotion ? 0.01 : 0.62, delay: reducedMotion ? 0 : 0.38, ease: [0.2, 0.8, 0.2, 1] }}
                >
                  <div className="detail-kicker">COURSE {activeCourse.number} / ACADEMIC SERIES</div>
                  <h2 id="course-detail-title">{displayTitles[activeCourse.id] ?? activeCourse.title}</h2>
                  <div className="detail-english" dir="ltr">{activeCourse.englishTitle}</div>
                  <p className="detail-description">{activeCourse.description}</p>
                </motion.div>

                <div className="detail-stats-actions">
                  <div className="detail-stat-row">
                    <div><b>{toFa(activeSessions.length)}</b><span>جلسه آموزشی</span></div>
                    <div><b>{toFa(activeQuestionCount)}</b><span>پرسش تخصصی</span></div>
                  </div>
                  <button
                    type="button"
                    className="detail-home-stats-button"
                    onClick={() => setDetailOpen(false)}
                    aria-label="بازگشت به صفحه اصلی"
                    title="بازگشت به صفحه اصلی"
                  >
                    <HomeIcon size={16} strokeWidth={1.8} />
                    <span>بازگشت به صفحه اصلی</span>
                  </button>
                </div>

                <section className="detail-sessions">
                  <div className="detail-section-heading">
                    <div>
                      <span>COURSE CONTENT</span>
                      <h3>جلسات آموزشی</h3>
                    </div>
                    <small>{toFa(activeSessions.length)} جلسه</small>
                  </div>

                  <div className="detail-session-list">
                    {activeSessions.map((session, index) => (
                      <motion.div
                        key={session.id}
                        className="detail-session-item"
                        initial={reducedMotion ? false : { y: 24, clipPath: 'inset(0 0 100% 0)' }}
                        animate={{ y: 0, clipPath: 'inset(0 0 0% 0)' }}
                        transition={{
                          duration: reducedMotion ? 0.01 : 0.58,
                          delay: reducedMotion ? 0 : 0.52 + index * 0.09,
                          ease: [0.2, 0.8, 0.2, 1],
                        }}
                      >
                        <Link
                          to={`/topic/${session.id}`}
                          className="detail-session-link"
                          onClick={(event) => openSession(event, session.id)}
                        >
                          <span className="detail-session-number">{toFa(index + 1)}</span>
                          <span className="detail-session-copy">
                            <b>سؤالات {session.sessionLabel}</b>
                            <small>{session.description}</small>
                          </span>
                          <span className="detail-session-count">{toFa(session.count)} سؤال</span>
                          <ArrowLeft className="detail-session-arrow" size={17} />
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </section>
              </div>

              <aside className="detail-cover-column">
                <motion.div
                  className="detail-cover-frame"
                  initial={reducedMotion ? false : { clipPath: 'circle(0% at 50% 50%)', scale: 0.92 }}
                  animate={{ clipPath: 'circle(75% at 50% 50%)', scale: 1 }}
                  transition={{ duration: reducedMotion ? 0.01 : 1.05, delay: reducedMotion ? 0 : 0.42, ease: [0.2, 0.8, 0.2, 1] }}
                >
                  <CoverArtwork course={activeCourse} large />
                </motion.div>
                <div className="detail-cover-note">
                  <span>ACADEMIC REFERENCE</span>
                  <b>{activeCourse.number} / {displayTitles[activeCourse.id] ?? activeCourse.title}</b>
                  <small>پرسش، تحلیل و پاسخ مستند</small>
                </div>
              </aside>
            </div>

            <div className="detail-bottomline">
              <span>RESEARCH · ANALYSIS · UNDERSTANDING</span>
              <span>{toFa(activeQuestionCount)} پرسش در {toFa(activeSessions.length)} جلسه</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
