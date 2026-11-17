import {Link,useParams} from 'react-router-dom';
import {findQuestion,findTopicForQuestion} from '../data/topics';
import Diagram from '../components/Diagram';
import {useEffect} from 'react';

export default function Question(){
  const {id=''}=useParams();
  const q=findQuestion(id);
  const topic=findTopicForQuestion(id);
  useEffect(()=>{window.scrollTo({top:0,behavior:'auto'})},[id]);
  useEffect(()=>{document.title=q?`${q.title} | پاسخ تشریحی`:'پاسخ تشریحی'},[q]);
  if(!q||!topic)return <main className="notice">پرسش پیدا نشد <Link to="/">بازگشت</Link></main>;
  return <>
    <section className="article-head"><small><Link to="/">خانه</Link> / {topic.title} / پاسخ تشریحی / {id.toUpperCase()}</small><h1>{q.title}</h1><div className="en">{q.en}</div></section>
    <main className="article-wrap"><article className="article-paper">
      <div className="article-tools"><button className="article-btn" onClick={()=>window.print()}>چاپ / ذخیره PDF</button></div>
      <figure className="article-figure"><Diagram question={q}/></figure>
      <section className="article-section"><h2>پاسخ تشریحی و جامع</h2><p>{q.explanation||q.summary}</p></section>
      <div className="article-grid">
        <section className="article-box"><h3>روش تحلیل و پیاده‌سازی</h3><p>{q.method||'روش تحلیل و پیاده‌سازی باید بر اساس مسئله، کیفیت داده و معیارهای ارزیابی انتخاب شود.'}</p></section>
        <section className="article-box"><h3>پاسخ انگلیسی</h3><p dir="ltr" style={{fontFamily:'Inter,Arial',textAlign:'left'}}>{q.english}</p></section>
        <section className="article-box"><h3>ترجمه فارسی پاسخ کوتاه</h3><p>{q.summary}</p></section>
        <section className="article-box"><h3>ملاحظات و محدودیت‌ها</h3><p>تفسیر نتایج باید با توجه به فرض‌های روش، کیفیت داده، زمینه کاربرد، محدودیت‌های اجرایی و معیارهای ارزیابی انجام شود. از تعمیم نتیجه خارج از دامنه شواهد خودداری کنید.</p></section>
      </div>
      <section className="article-section"><h2>ارجاع علمی و مستندات</h2><div className="article-ref">{q.reference||'منبع تکمیلی برای این سؤال باید بررسی شود.'}{q.quote&&<><h3>نقل‌قول دقیق انگلیسی</h3><blockquote className="article-quote">{q.quote}</blockquote><h3>ترجمه فارسی نقل‌قول</h3><p>{q.quote_fa}</p></>}</div>{!q.quote&&<p className="article-notice">نقل‌قول دقیقِ قابل راستی‌آزمایی در اطلاعات فعلی ثبت نشده است.</p>}</section>
    </article></main>
  </>;
}
