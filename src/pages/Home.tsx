import {Link} from 'react-router-dom';

export default function Home(){
  return (
    <main className="home-only">
      <section className="hero home-hero">
      <div className="hero-copy">
        <div className="hero-kicker"><span className="kicker-mark">AR</span><span>ACADEMIC KNOWLEDGE PLATFORM</span></div>
        <h1> مباحث کلان داده<br/><em>  وشبکه </em></h1>
        <p>کتابخانه‌ی دانشگاهی ارجاعات پژوهشی.</p>
        <div className="stats hero-stats"><b>06 <small>پرسش کلان‌داده</small></b><b>16 <small>پرسش شبکه</small></b><b>22 <small>پرسش پژوهشی</small></b></div>
        <div className="hero-actions" aria-label="انتخاب مبحث آموزشی">
          <Link className="topic-action topic-action-primary" to="/topic/big-data"><span className="action-index">01</span><span className="action-copy"><b>کلان‌داده</b><small>Big Data · 06 پرسش</small></span><span className="action-arrow">↗</span></Link>
          <Link className="topic-action topic-action-secondary" to="/topic/networks"><span className="action-index">02</span><span className="action-copy"><b>شبکه‌های کامپیوتری</b><small>Computer Networks · 16 پرسش</small></span><span className="action-arrow">↗</span></Link>
        </div>
        
      </div>
      <div className="hero-visual" aria-label="نمای مفهومی ارتباط داده، ساختار و بینش">
        <div className="visual-shell">
          <div className="visual-topline"><span>KNOWLEDGE ARCHITECTURE</span><span className="visual-status"><i/> CURATED RESEARCH</span></div>
          <svg className="knowledge-map" viewBox="0 0 520 280" role="img" aria-label="نمودار ارتباط داده، تحلیل و دانش">
            <defs>
              <linearGradient id="arNode" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6577f5"/><stop offset="1" stopColor="#22bda9"/></linearGradient>
              <linearGradient id="arLine" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#a17bea"/><stop offset="1" stopColor="#22bda9"/></linearGradient>
              <filter id="arGlow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="8" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
            </defs>
            <g className="map-grid">{Array.from({length:9},(_,i)=><line key={`v${i}`} x1={28+i*58} y1="16" x2={28+i*58} y2="260"/>)}{Array.from({length:5},(_,i)=><line key={`h${i}`} x1="20" y1={24+i*56} x2="500" y2={24+i*56}/>)}</g>
            <g className="map-links" fill="none" stroke="url(#arLine)" strokeWidth="2.4"><path d="M94 72 L210 126 L326 60 L430 122"/><path d="M94 72 L128 208 L246 224 L326 60"/><path d="M210 126 L246 224 L430 122"/><path d="M326 60 L376 218 L430 122"/></g>
            <g className="map-node map-node-small"><circle cx="94" cy="72" r="15"/><circle cx="128" cy="208" r="11"/><circle cx="376" cy="218" r="12"/></g>
            <g className="map-node map-node-main" filter="url(#arGlow)"><circle cx="210" cy="126" r="26"/><circle cx="326" cy="60" r="21"/><circle cx="430" cy="122" r="25"/><circle cx="246" cy="224" r="17"/></g>
            <g className="map-node-core"><circle cx="210" cy="126" r="7"/><circle cx="326" cy="60" r="6"/><circle cx="430" cy="122" r="7"/><circle cx="246" cy="224" r="5"/></g>
            <g className="map-labels"><text x="94" y="43" textAnchor="middle">INPUT</text><text x="210" y="174" textAnchor="middle">ANALYSIS</text><text x="326" y="29" textAnchor="middle">GRAPH</text><text x="430" y="166" textAnchor="middle">INSIGHT</text><text x="246" y="257" textAnchor="middle">MODEL</text></g>
          </svg>
          <div className="visual-footer"><span><i className="legend-dot purple"/> DATA</span><span><i className="legend-dot teal"/> CONNECTION</span><span><i className="legend-dot lilac"/> KNOWLEDGE</span></div>
        </div>
        <div className="visual-float visual-float-top"><b>22</b><span>RESEARCH QUESTIONS</span></div>
        <div className="visual-float visual-float-bottom"><b>AR</b><span>EXPLORE · ANALYZE · UNDERSTAND</span></div>
      </div>
    </section>
    </main>
  );
}
