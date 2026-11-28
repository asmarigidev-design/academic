import { useEffect, useLayoutEffect, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { useTheme } from '../hooks/ThemeContext';

export default function Layout() {
  const { theme, toggle } = useTheme();
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const updateScroll = () => {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      setProgress(
        scrollableHeight > 0
          ? (window.scrollY / scrollableHeight) * 100
          : 0
      );
      setShowTop(window.scrollY > 360);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });

    return () => window.removeEventListener('scroll', updateScroll);
  }, [location.pathname]);

  useLayoutEffect(() => {
    // Reset the viewport after the new route has committed but before paint.
    // This prevents the first content block from appearing behind the sticky header.
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    setShowTop(false);
  }, [location.pathname]);

  return (
    <>
      <style>{`
        .site-header {
          position: sticky;
          top: 3px;
          z-index: 30;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
        }

        .site-header .brand {
          flex: 0 0 auto;
        }

        .header-credits {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: clamp(14px, 2.2vw, 30px);
          flex: 1;
          min-width: 0;
          padding: 0 14px;
        }

        .header-credit {
          display: flex;
          flex-direction: column;
          gap: 1px;
          min-width: 0;
          white-space: nowrap;
          line-height: 1.65;
        }

        .header-credit span {
          color: var(--muted);
          font-size: 9px;
          font-weight: 500;
        }

        .header-credit strong {
          color: var(--ink);
          font-size: 11px;
          font-weight: 700;
        }

        .header-tools {
          display: flex;
          align-items: center;
          flex: 0 0 auto;
        }

        @media (max-width: 820px) {
          .site-header {
            position: sticky;
            top: 0;
            z-index: 30;
            display: grid;
            grid-template-columns: minmax(0, auto) minmax(0, 1fr) auto;
            align-items: center;
            flex-wrap: nowrap;
            gap: 8px;
            min-height: 64px;
            padding: 7px 12px;
          }

          .site-header .brand {
            display: flex;
            align-items: center;
            flex: 0 1 auto;
            min-width: 0;
            gap: 7px;
          }

          .site-header .brand > span {
            width: 34px;
            height: 34px;
            flex: 0 0 34px;
            border-radius: 11px;
            font-size: 13px;
          }

          .site-header .brand > div {
            min-width: 0;
          }

          .site-header .brand b {
            display: block;
            font-size: clamp(6px, 1.05vw, 8px);
            line-height: 1.35;
            letter-spacing: .45px;
            white-space: nowrap;
          }

          .site-header .brand small {
            display: block;
            font-size: clamp(6px, .95vw, 8px);
            line-height: 1.35;
            white-space: nowrap;
          }

          .header-credits {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            align-items: center;
            justify-content: stretch;
            gap: 4px;
            min-width: 0;
            flex: 1 1 auto;
            order: initial;
            padding: 0;
            border: 0;
          }

          .header-credit {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            min-width: 0;
            gap: 1px;
            white-space: normal;
            text-align: center;
            line-height: 1.35;
          }

          .header-credit span {
            font-size: clamp(6px, .95vw, 8px);
            line-height: 1.35;
            white-space: nowrap;
          }

          .header-credit strong {
            display: block;
            max-width: 100%;
            overflow: hidden;
            font-size: clamp(6px, 1vw, 8px);
            line-height: 1.4;
            text-overflow: ellipsis;
            white-space: nowrap;
          }

          .header-tools {
            display: flex;
            align-items: center;
            justify-content: flex-end;
            flex: 0 0 auto;
            order: initial;
          }

          .site-header #theme {
            width: 34px;
            height: 34px;
            border-radius: 11px;
            font-size: 17px;
          }
        }

        @media (max-width: 480px) {
          .site-header {
            grid-template-columns: minmax(0, .95fr) minmax(0, 1.25fr) auto;
            gap: 5px;
            min-height: 58px;
            padding: 6px 8px;
          }

          .site-header .brand {
            gap: 5px;
          }

          .site-header .brand > span {
            width: 30px;
            height: 30px;
            flex-basis: 30px;
            border-radius: 9px;
            font-size: 11px;
          }

          .site-header .brand b {
            font-size: 6px;
            letter-spacing: .2px;
          }

          .site-header .brand small {
            font-size: 6px;
          }

          .header-credits {
            gap: 2px;
          }

          .header-credit span {
            font-size: 6px;
          }

          .header-credit strong {
            font-size: 6.5px;
          }

          .site-header #theme {
            width: 30px;
            height: 30px;
            border-radius: 9px;
            font-size: 15px;
          }
        }

        @media (max-width: 360px) {
          .site-header {
            grid-template-columns: minmax(0, .9fr) minmax(0, 1.3fr) auto;
            gap: 3px;
            padding-inline: 6px;
          }

          .site-header .brand > span {
            width: 27px;
            height: 27px;
            flex-basis: 27px;
          }

          .site-header .brand b,
          .site-header .brand small,
          .header-credit span,
          .header-credit strong {
            font-size: 5.7px;
          }

          .header-credits {
            gap: 1px;
          }

          .site-header #theme {
            width: 28px;
            height: 28px;
          }
        }
      `}</style>

      <div className="progress" style={{ width: `${progress}%` }} />

      <header className="site-header" id="top">
        <Link
          className="brand"
          to="/"
          aria-label="صفحه اصلی مرجع علمی"
        >
          <span>AR</span>
          <div>
            <b>ACADEMIC REFERENCE</b>
            <small>مرجع علمی و پژوهشی</small>
          </div>
        </Link>

        <div className="header-credits" aria-label="مشخصات پژوهش">
          <div className="header-credit">
            <span>تهیه و تدوین</span>
<<<<<<< HEAD
            <strong>اسماریگی</strong>
=======
            <strong>... </strong>
>>>>>>> 0bcdf4e (Update UI)
          </div>

          <div className="header-credit">
            <span>استاد</span>
<<<<<<< HEAD
            <strong>دکتر بهزاد دهواری</strong>
=======
            <strong>... </strong>
>>>>>>> 0bcdf4e (Update UI)
          </div>

          <div className="header-credit">
            <span>دانشگاه</span>
<<<<<<< HEAD
            <strong>آزاداسلامی</strong>
=======
            <strong>... </strong>
>>>>>>> 0bcdf4e (Update UI)
          </div>
        </div>

        <div className="header-tools">
          <button
            id="theme"
            onClick={toggle}
            aria-label="تغییر تم"
            title="تغییر تم"
          >
            {theme === 'dark' ? '☀' : '◐'}
          </button>
        </div>
      </header>

      <Outlet />

      {location.pathname !== '/' && (
        <footer className="site-footer">
          <div className="footer-brand">
            <span className="footer-mark">AR</span>
            <div>
              <b>ACADEMIC REFERENCE</b>
              <p>
                مرجع علمی و پژوهشی · رایانافیزیکی، روش تحقیق، کلان‌داده و شبکه‌های اجتماعی
              </p>
            </div>
          </div>
          <small>پژوهش، تحلیل و یادگیری در مهندسی نرم‌افزار.</small>
        </footer>
      )}

      <button
        className={`top top-global ${showTop ? 'is-visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="رفتن به ابتدای صفحه"
        title="رفتن به ابتدای صفحه"
      >
        <ArrowUp size={21} strokeWidth={1.9} />
      </button>
    </>
  );
}