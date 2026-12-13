#!/usr/bin/env python3
"""Generate the questions-and-answers PDF from src/data/lessonsData.json.

For Vazirmatn embedding, place Vazirmatn-Regular.ttf in public/fonts/.
If the file is absent, the script falls back to the system Noto Sans Arabic font.
"""
import json
from pathlib import Path
from html import escape
from weasyprint import HTML

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "src" / "data" / "lessonsData.json"
FONT = ROOT / "public" / "fonts" / "Vazirmatn-Regular.ttf"
OUT = ROOT / "questions-and-answers.pdf"

courses = json.loads(DATA.read_text(encoding="utf-8"))
font_css = (
    "@font-face{font-family:Vazirmatn;src:url('public/fonts/Vazirmatn-Regular.ttf') format('truetype');font-weight:400;}"
    if FONT.exists()
    else "/* Vazirmatn-Regular.ttf not found: system Noto Sans Arabic fallback is used. */"
)
font_family = "Vazirmatn, 'Noto Sans Arabic', Tahoma, sans-serif" if FONT.exists() else "'Noto Sans Arabic', Tahoma, sans-serif"

toc = []
body = []
for course in courses:
    session_links = []
    for session in course["sessions"]:
        session_links.append(f"<li>{escape(session['title'])} ({len(session['questions'])} پرسش)</li>")
    toc.append(f"<li><strong>{escape(course['title'])}</strong><ol>{''.join(session_links)}</ol></li>")

    session_html = []
    for session in course["sessions"]:
        question_html = []
        for index, question in enumerate(session["questions"], start=1):
            answer = question.get("answer") or question.get("explanation") or question.get("summary") or "پاسخی برای این پرسش ثبت نشده است."
            question_html.append(
                f"<article class='question'><h3>{index}. {escape(question['title'])}</h3>"
                f"<p>{escape(answer).replace(chr(10), '<br/>')}</p></article>"
            )
        session_html.append(
            f"<section class='session'><h2>{escape(session['title'])}</h2>{''.join(question_html)}</section>"
        )
    body.append(f"<section class='course'><h1>{escape(course['title'])}</h1>{''.join(session_html)}</section>")

html = f"""<!doctype html>
<html lang="fa" dir="rtl">
<head>
<meta charset="utf-8">
<style>
{font_css}
@page {{
  size: A4;
  margin: 2cm;
  @bottom-center {{ content: counter(page); font-family: {font_family}; font-size: 9pt; color: #666; }}
}}
html, body {{ direction: rtl; }}
body {{ font-family: {font_family}; font-size: 12pt; line-height: 1.8; color: #1f2937; }}
h1 {{ font-size: 22pt; color: #18375f; margin: 0 0 18pt; border-bottom: 2px solid #c6d6e8; padding-bottom: 8pt; }}
h2 {{ font-size: 16pt; color: #315d8e; margin: 18pt 0 10pt; border-bottom: 1px solid #dce5ef; padding-bottom: 5pt; }}
h3 {{ font-size: 12.5pt; color: #172a45; margin: 0 0 6pt; line-height: 1.8; }}
p {{ font-size: 12pt; line-height: 1.8; text-align: justify; margin: 0; }}
.cover {{ height: 245mm; display: flex; flex-direction: column; justify-content: center; page-break-after: always; }}
.cover .kicker {{ color: #4b76a8; font-size: 12pt; font-weight: bold; }}
.cover h1 {{ border: 0; font-size: 29pt; line-height: 1.6; margin: 15pt 0; }}
.cover p {{ color: #68778c; font-size: 13pt; }}
.cover .meta {{ margin-top: 28pt; color: #56708e; font-size: 11pt; }}
.toc {{ page-break-after: always; }}
.toc h1 {{ border: 0; }}
.toc ol {{ padding-right: 22pt; line-height: 2; }}
.toc li {{ margin-bottom: 4pt; }}
.course {{ page-break-before: always; }}
.session {{ margin-top: 18pt; }}
.question {{ margin: 13pt 0 18pt; break-inside: avoid; }}
.question p {{ white-space: pre-wrap; }}
</style>
</head>
<body>
<div class="cover">
  <div class="kicker">مجموعه آموزشی</div>
  <h1>پرسش‌ها و پاسخ‌های چهار درس تخصصی</h1>
  <p>شبکه‌های اجتماعی · سامانه‌های سایبرفیزیکی · تحلیل کلان داده‌ها · روش تحقیق</p>
  <div class="meta">{len(courses)} درس · {sum(len(c['sessions']) for c in courses)} جلسه · {sum(len(s['questions']) for c in courses for s in c['sessions'])} پرسش و پاسخ</div>
</div>
<section class="toc"><h1>فهرست مطالب</h1><ol>{''.join(toc)}</ol></section>
{''.join(body)}
</body></html>
"""
HTML(string=html, base_url=str(ROOT)).write_pdf(OUT)
print(f"Created: {OUT}")
