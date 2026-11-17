import { useEffect, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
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

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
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
            flex-wrap: wrap;
            gap: 10px 16px;
            padding-top: 10px;
            padding-bottom: 10px;
          }

          .site-header .brand {
            flex: 1 1 auto;
          }

          .header-tools {
            order: 2;
          }

          .header-credits {
            order: 3;
            flex: 1 0 100%;
            justify-content: flex-start;
            gap: clamp(18px, 5vw, 42px);
            padding: 9px 2px 1px;
            border-top: 1px solid var(--line);
          }
        }

        @media (max-width: 480px) {
          .header-credits {
            gap: 10px 18px;
            justify-content: space-between;
          }

          .header-credit {
            white-space: normal;
            flex: 1 1 28%;
          }

          .header-credit span {
            font-size: 8px;
          }

          .header-credit strong {
            font-size: 9px;
            line-height: 1.6;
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
            <strong> اسما ریگی</strong>
          </div>

          <div className="header-credit">
            <span>استاد</span>
            <strong>دکتر بهزاددهواری</strong>
          </div>

          <div className="header-credit">
            <span>دانشگاه</span>
            <strong>دانشگاه آزاداسلامی</strong>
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
                مرجع علمی و پژوهشی · کلان‌داده و شبکه‌های کامپیوتری
              </p>
            </div>
          </div>
          <small>پژوهش، تحلیل و یادگیری در مهندسی نرم‌افزار.</small>
        </footer>
      )}

      <button
        className={`top top-global ${showTop ? 'is-visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="بازگشت به بالای صفحه"
        title="بازگشت به بالا"
      >
        ↑
      </button>
    </>
  );
}