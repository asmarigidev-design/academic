import { useId, type ReactNode } from 'react';
import type { Question } from '../types/content';
import SessionDiagram, { hasSessionDiagram } from './SessionDiagram';

type Tone = 'a' | 'b' | 'c';
type DiagramNode = { label: string; sub?: string; tone?: Tone; detail?: string };
type GraphNode = { id: string; x: number; y: number; label?: string; tone?: Tone; r?: number };
type GraphEdge = { from: string; to: string; directed?: boolean; tone?: Tone; dashed?: boolean };

const toneVar = (tone: Tone = 'a') => `var(--${tone})`;

function Arrow({ x1, y1, x2, y2, marker, tone = 'a', dashed = false, width = 2 }: {
  x1: number; y1: number; x2: number; y2: number; marker: string; tone?: Tone; dashed?: boolean; width?: number;
}) {
  return <path d={`M${x1} ${y1} L${x2} ${y2}`} fill="none" stroke={toneVar(tone)} strokeWidth={width}
    strokeLinecap="round" strokeDasharray={dashed ? '5 5' : undefined} markerEnd={`url(#${marker}-${tone})`} />;
}

function CurveArrow({ d, marker, tone = 'b', dashed = false, width = 2 }: {
  d: string; marker: string; tone?: Tone; dashed?: boolean; width?: number;
}) {
  return <path d={d} fill="none" stroke={toneVar(tone)} strokeWidth={width} strokeLinecap="round"
    strokeDasharray={dashed ? '5 5' : undefined} markerEnd={`url(#${marker}-${tone})`} />;
}

function NodeBox({ x, y, w = 116, h = 76, index, label, sub, tone = 'a', detail }: {
  x: number; y: number; w?: number; h?: number; index?: string; label: string; sub?: string; tone?: Tone; detail?: string;
}) {
  return <g>
    <rect x={x} y={y} width={w} height={h} rx="13" fill="var(--card)" stroke="var(--line)" strokeWidth="1.2" />
    <rect x={x} y={y + 12} width="4" height={h - 24} rx="2" fill={toneVar(tone)} />
    {index && <text x={x + w - 12} y={y + 17} textAnchor="end" className="diagram-index">{index}</text>}
    <text x={x + w / 2} y={y + (sub ? 39 : 44)} textAnchor="middle" className="diagram-node-label" textLength={Math.min(w - 18, Math.max(42, label.length * 8.2))} lengthAdjust="spacingAndGlyphs">{label}</text>
    {sub && <text x={x + w / 2} y={y + 57} textAnchor="middle" className="diagram-node-sub" textLength={Math.min(w - 16, Math.max(36, sub.length * 5.2))} lengthAdjust="spacingAndGlyphs">{sub}</text>}
    {detail && <text x={x + w / 2} y={y + h - 7} textAnchor="middle" className="diagram-node-detail" textLength={Math.min(w - 18, Math.max(36, detail.length * 5.4))} lengthAdjust="spacingAndGlyphs">{detail}</text>}
  </g>;
}

function Graph({ nodes, edges, marker, nodeRadius = 15 }: { nodes: GraphNode[]; edges: GraphEdge[]; marker: string; nodeRadius?: number }) {
  const byId = new Map(nodes.map(n => [n.id, n]));
  return <g>
    {edges.map((edge, i) => {
      const a = byId.get(edge.from); const b = byId.get(edge.to);
      if (!a || !b) return null;
      const dx = b.x - a.x; const dy = b.y - a.y; const len = Math.max(1, Math.hypot(dx, dy));
      const r1 = a.r ?? nodeRadius; const r2 = b.r ?? nodeRadius;
      const x1 = a.x + dx / len * (r1 + 2); const y1 = a.y + dy / len * (r1 + 2);
      const x2 = b.x - dx / len * (r2 + 4); const y2 = b.y - dy / len * (r2 + 4);
      return <path key={`e-${i}`} d={`M${x1} ${y1} L${x2} ${y2}`} fill="none" stroke={toneVar(edge.tone ?? 'a')}
        strokeWidth="2" strokeOpacity=".72" strokeDasharray={edge.dashed ? '4 4' : undefined}
        markerEnd={edge.directed ? `url(#${marker}-${edge.tone ?? 'a'})` : undefined} strokeLinecap="round" />;
    })}
    {nodes.map((node) => <g key={node.id}>
      <circle cx={node.x} cy={node.y} r={node.r ?? nodeRadius} fill={toneVar(node.tone ?? 'a')} fillOpacity=".15"
        stroke={toneVar(node.tone ?? 'a')} strokeWidth="2" />
      {node.label && <text x={node.x} y={node.y + 3.5} textAnchor="middle" className="diagram-graph-label" textLength={Math.min((node.r ?? nodeRadius) * 1.55, Math.max(10, node.label.length * 5))} lengthAdjust="spacingAndGlyphs">{node.label}</text>}
    </g>)}
  </g>;
}

function Tag({ x, y, text, tone = 'a', w = 92 }: { x: number; y: number; text: string; tone?: Tone; w?: number }) {
  return <g>
    <rect x={x - w / 2} y={y - 13} width={w} height="26" rx="13" fill={toneVar(tone)} fillOpacity=".12" stroke={toneVar(tone)} strokeOpacity=".35" />
    <text x={x} y={y + 4} textAnchor="middle" className="diagram-tag" textLength={Math.min(w - 16, Math.max(35, text.length * 6.2))} lengthAdjust="spacingAndGlyphs">{text}</text>
  </g>;
}

function SectionLabel({ x, y, children, tone = 'a' }: { x: number; y: number; children: ReactNode; tone?: Tone }) {
  return <text x={x} y={y} className="diagram-section-label" fill={toneVar(tone)}>{children}</text>;
}

function Flow({ nodes, marker, y = 104, start = 22, w = 112, h = 76, gap }: {
  nodes: DiagramNode[]; marker: string; y?: number; start?: number; w?: number; h?: number; gap?: number;
}) {
  const actualGap = gap ?? (760 - start * 2 - w * nodes.length) / Math.max(1, nodes.length - 1);
  return <g>
    {nodes.slice(0, -1).map((_, i) => {
      const x = start + i * (w + actualGap);
      return <Arrow key={`flow-${i}`} x1={x + w + 4} y1={y + h / 2} x2={x + w + actualGap - 5} y2={y + h / 2} marker={marker} tone="b" />;
    })}
    {nodes.map((node, i) => <NodeBox key={`${node.label}-${i}`} x={start + i * (w + actualGap)} y={y} w={w} h={h}
      index={String(i + 1).padStart(2, '0')} label={node.label} sub={node.sub} tone={node.tone ?? (i % 2 ? 'b' : 'a')} />)}
  </g>;
}

function BigDataLifecycle({ marker }: { marker: string }) {
  const nodes: DiagramNode[] = [
    { label: 'تعریف مسئله', sub: 'Discovery', tone: 'a' },
    { label: 'دریافت داده', sub: 'Acquisition', tone: 'b' },
    { label: 'آماده‌سازی', sub: 'Preparation', tone: 'c' },
    { label: 'طراحی مدل', sub: 'Planning', tone: 'a' },
    { label: 'ساخت و آزمون', sub: 'Modeling', tone: 'b' },
    { label: 'استقرار و پایش', sub: 'Deployment', tone: 'c' },
  ];
  return <>
    <Flow nodes={nodes} marker={marker} y={87} start={18} w={106} h={78} gap={17.6} />
    <CurveArrow d="M708 177 V207 Q708 224 690 224 H68 Q50 224 50 207 V177" marker={marker} tone="c" />
    <Tag x={380} y={224} text="بازخورد و تکرار چرخه" tone="c" w={160} />
    <text x="380" y="66" textAnchor="middle" className="diagram-note">چرخه تحلیلی؛ بازگشت به مراحل قبل در صورت تغییر مسئله یا کیفیت داده</text>
  </>;
}

function DescriptiveAnalytics({ marker }: { marker: string }) {
  return <>
    <SectionLabel x={28} y={69}>ورودی‌ها</SectionLabel>
    <NodeBox x={28} y={91} w={142} label="داده‌های تاریخی" sub="Logs · Events · Records" tone="a" />
    <NodeBox x={28} y={180} w={142} label="داده‌های جاری" sub="Current observations" tone="b" />
    <Arrow x1={170} y1={129} x2={225} y2={129} marker={marker} tone="a" />
    <Arrow x1={170} y1={218} x2={225} y2={160} marker={marker} tone="b" />
    <NodeBox x={226} y={105} w={150} h={92} label="تجمیع و خلاصه‌سازی" sub="Group · Count · Aggregate" tone="c" />
    <Arrow x1={376} y1={151} x2={430} y2={151} marker={marker} tone="b" />
    <NodeBox x={432} y={105} w={142} h={92} label="تحلیل توصیفی" sub="KPIs · Trends · Distribution" tone="a" />
    <Arrow x1={574} y1={151} x2={620} y2={151} marker={marker} tone="b" />
    <NodeBox x={622} y={105} w={116} h={92} label="داشبورد" sub="What happened?" tone="b" />
    <Tag x={302} y={224} text="بدون ادعای علیت" tone="c" w={150} />
    <Tag x={642} y={224} text="گزارش و بینش" tone="b" w={116} />
  </>;
}

function PredictivePrescriptive({ marker }: { marker: string }) {
  return <>
    <NodeBox x={24} y={105} w={128} h={82} label="داده تاریخی" sub="Past observations" tone="a" />
    <Arrow x1={152} y1={146} x2={205} y2={146} marker={marker} tone="b" />
    <NodeBox x={207} y={105} w={140} h={82} label="مدل پیش‌بینی" sub="Statistical / ML" tone="a" />
    <Arrow x1={347} y1={146} x2={400} y2={146} marker={marker} tone="b" />
    <NodeBox x={402} y={105} w={132} h={82} label="برآورد آینده" sub="What may happen?" tone="c" />
    <path d="M534 146 H565 V91 H592" fill="none" stroke="var(--a)" strokeWidth="2" />
    <Arrow x1={565} y1={91} x2={592} y2={91} marker={marker} tone="a" />
    <NodeBox x={594} y={58} w={142} h={68} label="پیشنهاد اقدام" sub="Prescriptive" tone="b" />
    <path d="M534 146 H565 V202 H592" fill="none" stroke="var(--b)" strokeWidth="2" />
    <Arrow x1={565} y1={202} x2={592} y2={202} marker={marker} tone="b" />
    <NodeBox x={594} y={169} w={142} h={68} label="اهداف و قیود" sub="Optimization" tone="c" />
    <Tag x={270} y={218} text="چه رخ می‌دهد؟" tone="a" w={116} />
    <Tag x={664} y={145} text="چه باید کرد؟" tone="b" w={112} />
  </>;
}

function FourVs() {
  const items = [
    { x: 28, y: 80, title: 'حجم', en: 'VOLUME', detail: 'مقدار و مقیاس داده', tone: 'a' as Tone, kind: 0 },
    { x: 392, y: 80, title: 'سرعت', en: 'VELOCITY', detail: 'نرخ تولید و پردازش', tone: 'b' as Tone, kind: 1 },
    { x: 28, y: 166, title: 'تنوع', en: 'VARIETY', detail: 'قالب‌ها و منابع گوناگون', tone: 'c' as Tone, kind: 2 },
    { x: 392, y: 166, title: 'صحت', en: 'VERACITY', detail: 'کیفیت و اعتمادپذیری', tone: 'a' as Tone, kind: 3 },
  ];
  return <>
    {items.map((item) => <g key={item.en}>
      <rect x={item.x} y={item.y} width="340" height="70" rx="13" fill="var(--card)" stroke="var(--line)" />
      <rect x={item.x} y={item.y} width="5" height="70" rx="2" fill={toneVar(item.tone)} />
      <circle cx={item.x + 42} cy={item.y + 35} r="22" fill={toneVar(item.tone)} fillOpacity=".13" stroke={toneVar(item.tone)} strokeOpacity=".55" />
      {item.kind === 0 && <g stroke={toneVar(item.tone)} strokeWidth="3" fill="none"><rect x={item.x + 30} y={item.y + 23} width="24" height="24" rx="3"/><path d={`M${item.x + 36} ${item.y + 18}h24v24`} /></g>}
      {item.kind === 1 && <g stroke={toneVar(item.tone)} strokeWidth="3" strokeLinecap="round"><path d={`M${item.x + 28} ${item.y + 29}h23 M${item.x + 35} ${item.y + 36}h23 M${item.x + 28} ${item.y + 43}h23`} /></g>}
      {item.kind === 2 && <g fill="none" stroke={toneVar(item.tone)} strokeWidth="2.5"><circle cx={item.x + 35} cy={item.y + 35} r="8"/><rect x={item.x + 43} y={item.y + 24} width="13" height="13" rx="2"/><path d={`M${item.x + 29} ${item.y + 49}l9 -7 9 7`} /></g>}
      {item.kind === 3 && <g fill="none" stroke={toneVar(item.tone)} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d={`M${item.x + 42} ${item.y + 19}l15 6v11c0 9-7 15-15 19-8-4-15-10-15-19V25z`} /><path d={`M${item.x + 35} ${item.y + 36}l5 5 10-11`} /></g>}
      <text x={item.x + 80} y={item.y + 27} className="diagram-node-label">{item.title}</text>
      <text x={item.x + 80} y={item.y + 43} className="diagram-node-sub">{item.en}</text>
      <text x={item.x + 320} y={item.y + 42} textAnchor="end" className="diagram-node-detail">{item.detail}</text>
    </g>)}
  </>;
}

function DataTypes() {
  const types = [
    { x: 26, title: 'ساختاریافته', en: 'Structured', tone: 'a' as Tone, kind: 0, sub: 'Schema ثابت · جدول' },
    { x: 270, title: 'نیمه‌ساختاریافته', en: 'Semi-structured', tone: 'b' as Tone, kind: 1, sub: 'کلید / برچسب · JSON' },
    { x: 514, title: 'بدون ساختار', en: 'Unstructured', tone: 'c' as Tone, kind: 2, sub: 'متن · تصویر · صوت · ویدئو' },
  ];
  return <>
    {types.map((t) => <g key={t.en}>
      <rect x={t.x} y="74" width="220" height="145" rx="15" fill="var(--card)" stroke="var(--line)" />
      <rect x={t.x} y="74" width="220" height="5" rx="2" fill={toneVar(t.tone)} />
      <text x={t.x + 110} y="101" textAnchor="middle" className="diagram-node-label">{t.title}</text>
      <text x={t.x + 110} y="117" textAnchor="middle" className="diagram-node-sub">{t.en}</text>
      {t.kind === 0 && <g stroke={toneVar(t.tone)} strokeWidth="1.5" fill="none">
        <rect x={t.x + 48} y="132" width="124" height="48" rx="5" />
        <path d={`M${t.x + 48} 148h124 M${t.x + 89} 132v48 M${t.x + 130} 132v48 M${t.x + 48} 164h124`} />
      </g>}
      {t.kind === 1 && <g stroke={toneVar(t.tone)} strokeWidth="1.7" fill="none" strokeLinecap="round">
        <path d={`M${t.x + 66} 136h-8v38h8 M${t.x + 154} 136h8v38h-8`} />
        <path d={`M${t.x + 76} 144h34 M${t.x + 76} 155h65 M${t.x + 76} 166h48`} />
        <circle cx={t.x + 68} cy="144" r="2" fill={toneVar(t.tone)} /><circle cx={t.x + 68} cy="155" r="2" fill={toneVar(t.tone)} /><circle cx={t.x + 68} cy="166" r="2" fill={toneVar(t.tone)} />
      </g>}
      {t.kind === 2 && <g fill="none" stroke={toneVar(t.tone)} strokeWidth="2">
        <rect x={t.x + 53} y="135" width="32" height="28" rx="5" /><circle cx={t.x + 69} cy="149" r="6" />
        <path d={`M${t.x + 100} 137h24v26h-24z M${t.x + 100} 143h24 M${t.x + 100} 150h24`} />
        <path d={`M${t.x + 143} 142q10 -10 20 0v16q-10 10-20 0z`} />
      </g>}
      <text x={t.x + 110} y="201" textAnchor="middle" className="diagram-node-detail">{t.sub}</text>
    </g>)}
  </>;
}

function MetadataFlow({ marker }: { marker: string }) {
  return <>
    <NodeBox x={22} y={103} w={118} label="منابع داده" sub="DB · Files · Events" tone="a" />
    <Arrow x1={140} y1={141} x2={183} y2={141} marker={marker} tone="b" />
    <NodeBox x={185} y={103} w={132} label="استخراج فراداده" sub="Schema · Owner" tone="b" />
    <Arrow x1={317} y1={141} x2={360} y2={141} marker={marker} tone="c" />
    <NodeBox x={362} y={103} w={132} label="کاتالوگ داده" sub="Search · Discovery" tone="c" />
    <Arrow x1={494} y1={141} x2={537} y2={141} marker={marker} tone="a" />
    <NodeBox x={539} y={103} w={198} label="حاکمیت و تبار داده" sub="Lineage · Quality · Access" tone="a" />
    <CurveArrow d="M430 181 V210 H252 V181" marker={marker} tone="b" dashed />
    <Tag x={342} y={211} text="به‌روزرسانی و کنترل کیفیت" tone="b" w={176} />
  </>;
}

function BetweennessRemoval({ marker }: { marker: string }) {
  const leftNodes: GraphNode[] = [
    { id: 'a1', x: 70, y: 111, label: '1', tone: 'a' }, { id: 'a2', x: 112, y: 78, label: '2', tone: 'a' },
    { id: 'a3', x: 112, y: 145, label: '3', tone: 'a' }, { id: 'bridge', x: 198, y: 111, label: 'B', tone: 'c', r: 19 },
    { id: 'b1', x: 284, y: 78, label: '4', tone: 'b' }, { id: 'b2', x: 326, y: 111, label: '5', tone: 'b' },
    { id: 'b3', x: 284, y: 145, label: '6', tone: 'b' },
  ];
  const rightNodes: GraphNode[] = [
    { id: 'c1', x: 482, y: 78, label: '1', tone: 'a' }, { id: 'c2', x: 524, y: 111, label: '2', tone: 'a' },
    { id: 'c3', x: 482, y: 145, label: '3', tone: 'a' }, { id: 'd1', x: 652, y: 78, label: '4', tone: 'b' },
    { id: 'd2', x: 694, y: 111, label: '5', tone: 'b' }, { id: 'd3', x: 652, y: 145, label: '6', tone: 'b' },
  ];
  return <>
    <Tag x={196} y={54} text="پیش از حذف" tone="a" w={104} />
    <Graph nodes={leftNodes} edges={[
      { from: 'a1', to: 'a2', tone: 'a' }, { from: 'a1', to: 'a3', tone: 'a' }, { from: 'a2', to: 'a3', tone: 'a' },
      { from: 'a2', to: 'bridge', tone: 'c' }, { from: 'a3', to: 'bridge', tone: 'c' },
      { from: 'bridge', to: 'b1', tone: 'c' }, { from: 'bridge', to: 'b3', tone: 'c' },
      { from: 'b1', to: 'b2', tone: 'b' }, { from: 'b2', to: 'b3', tone: 'b' }, { from: 'b1', to: 'b3', tone: 'b' },
    ]} marker={marker} />
    <path d="M370 111h42" stroke="var(--muted)" strokeWidth="1.5" strokeDasharray="4 4" />
    <text x="391" y="96" textAnchor="middle" className="diagram-node-sub">حذف B</text>
    <Tag x={590} y={54} text="پس از حذف" tone="b" w={104} />
    <Graph nodes={rightNodes} edges={[
      { from: 'c1', to: 'c2', tone: 'a' }, { from: 'c1', to: 'c3', tone: 'a' }, { from: 'c2', to: 'c3', tone: 'a' },
      { from: 'd1', to: 'd2', tone: 'b' }, { from: 'd2', to: 'd3', tone: 'b' }, { from: 'd1', to: 'd3', tone: 'b' },
    ]} marker={marker} />
    <text x="505" y="194" className="diagram-note">جزیره A</text><text x="657" y="194" className="diagram-note">جزیره B</text>
    <text x="380" y="235" textAnchor="middle" className="diagram-note">گره واسط حیاتی حذف می‌شود؛ مسیرهای بین دو خوشه قطع می‌شوند.</text>
  </>;
}

function DirectedVsUndirected({ marker }: { marker: string }) {
  const nodes = [
    { id: 'a', x: 95, y: 122, label: 'A', tone: 'a' as Tone }, { id: 'b', x: 180, y: 80, label: 'B', tone: 'a' as Tone },
    { id: 'c', x: 180, y: 164, label: 'C', tone: 'a' as Tone }, { id: 'd', x: 268, y: 122, label: 'D', tone: 'a' as Tone },
    { id: 'e', x: 492, y: 122, label: 'A', tone: 'b' as Tone }, { id: 'f', x: 578, y: 80, label: 'B', tone: 'b' as Tone },
    { id: 'g', x: 578, y: 164, label: 'C', tone: 'b' as Tone }, { id: 'h', x: 666, y: 122, label: 'D', tone: 'b' as Tone },
  ];
  return <>
    <Tag x={183} y={52} text="گراف بدون جهت" tone="a" w={132} />
    <Graph nodes={nodes.slice(0, 4)} edges={[{ from: 'a', to: 'b', tone: 'a' }, { from: 'a', to: 'c', tone: 'a' }, { from: 'b', to: 'd', tone: 'a' }, { from: 'c', to: 'd', tone: 'a' }]} marker={marker} />
    <text x="180" y="211" textAnchor="middle" className="diagram-note">رابطه دوطرفه؛ انتشار در هر دو مسیر</text>
    <Tag x={580} y={52} text="گراف جهت‌دار" tone="b" w={122} />
    <Graph nodes={nodes.slice(4)} edges={[{ from: 'e', to: 'f', directed: true, tone: 'b' }, { from: 'e', to: 'g', directed: true, tone: 'b' }, { from: 'f', to: 'h', directed: true, tone: 'b' }, { from: 'g', to: 'h', directed: true, tone: 'b' }]} marker={marker} />
    <text x="580" y="211" textAnchor="middle" className="diagram-note">دنبال‌کردن یک‌طرفه؛ انتشار تابع جهت یال</text>
    <path d="M380 65V218" stroke="var(--line)" strokeWidth="1.5" strokeDasharray="4 5" />
  </>;
}

function CommunityDetection({ marker }: { marker: string }) {
  const nodes: GraphNode[] = [
    { id: 'a', x: 110, y: 100, label: '1', tone: 'a' }, { id: 'b', x: 150, y: 72, label: '2', tone: 'a' }, { id: 'c', x: 170, y: 132, label: '3', tone: 'a' }, { id: 'd', x: 95, y: 153, label: '4', tone: 'a' },
    { id: 'e', x: 355, y: 95, label: '5', tone: 'b' }, { id: 'f', x: 400, y: 70, label: '6', tone: 'b' }, { id: 'g', x: 410, y: 132, label: '7', tone: 'b' }, { id: 'h', x: 350, y: 155, label: '8', tone: 'b' },
    { id: 'i', x: 610, y: 100, label: '9', tone: 'c' }, { id: 'j', x: 655, y: 72, label: '10', tone: 'c' }, { id: 'k', x: 665, y: 132, label: '11', tone: 'c' }, { id: 'l', x: 610, y: 155, label: '12', tone: 'c' },
  ];
  const edges: GraphEdge[] = [
    { from: 'a', to: 'b', tone: 'a' }, { from: 'a', to: 'c', tone: 'a' }, { from: 'a', to: 'd', tone: 'a' }, { from: 'b', to: 'c', tone: 'a' }, { from: 'c', to: 'd', tone: 'a' },
    { from: 'e', to: 'f', tone: 'b' }, { from: 'e', to: 'g', tone: 'b' }, { from: 'e', to: 'h', tone: 'b' }, { from: 'f', to: 'g', tone: 'b' }, { from: 'g', to: 'h', tone: 'b' },
    { from: 'i', to: 'j', tone: 'c' }, { from: 'i', to: 'k', tone: 'c' }, { from: 'i', to: 'l', tone: 'c' }, { from: 'j', to: 'k', tone: 'c' }, { from: 'k', to: 'l', tone: 'c' },
    { from: 'c', to: 'e', tone: 'a', dashed: true }, { from: 'g', to: 'i', tone: 'b', dashed: true },
  ];
  return <>
    <Graph nodes={nodes} edges={edges} marker={marker} nodeRadius={14} />
    <Tag x={136} y={204} text="جامعه A" tone="a" w={92} /><Tag x={380} y={204} text="جامعه B" tone="b" w={92} /><Tag x={638} y={204} text="جامعه C" tone="c" w={92} />
    <text x="380" y="239" textAnchor="middle" className="diagram-note">خوشه‌بندی از تراکم پیوندها استنباط می‌شود، نه لزوماً از آگاهی اعضا</text>
  </>;
}

function MediaStorage({ marker }: { marker: string }) {
  return <>
    <NodeBox x={20} y={105} w={126} label="دریافت رسانه" sub="Upload / Ingest" tone="a" />
    <Arrow x1={146} y1={143} x2={184} y2={143} marker={marker} tone="b" />
    <NodeBox x={186} y={105} w={132} label="ذخیره‌سازی شیءگرا" sub="Object Storage" tone="b" />
    <Arrow x1={318} y1={143} x2={356} y2={143} marker={marker} tone="c" />
    <NodeBox x={358} y={105} w={126} label="فراداده و ایندکس" sub="Metadata / Index" tone="c" />
    <Arrow x1={484} y1={143} x2={522} y2={143} marker={marker} tone="a" />
    <NodeBox x={524} y={105} w={104} label="CDN و Cache" sub="Fast delivery" tone="a" />
    <Arrow x1={628} y1={143} x2={660} y2={143} marker={marker} tone="b" />
    <NodeBox x={662} y={105} w={76} label="بازیابی" sub="Retrieve" tone="b" />
    <Tag x={250} y={214} text="نسخه‌پذیری و دوام" tone="b" w={142} />
    <Tag x={557} y={214} text="تحویل کم‌تأخیر" tone="a" w={126} />
  </>;
}

function SqlNoSql({ marker }: { marker: string }) {
  return <>
    <NodeBox x={298} y={56} w={164} h={60} label="لایه برنامه" sub="Social platform" tone="c" />
    <path d="M380 116V139H192V157 M380 139H568V157" fill="none" stroke="var(--muted)" strokeWidth="1.8" />
    <Arrow x1={192} y1={139} x2={192} y2={157} marker={marker} tone="a" />
    <Arrow x1={568} y1={139} x2={568} y2={157} marker={marker} tone="b" />
    <NodeBox x={70} y={159} w={244} h={72} label="پایگاه داده SQL" sub="Users · Payments · Relations" tone="a" />
    <NodeBox x={446} y={159} w={244} h={72} label="پایگاه داده NoSQL" sub="Feed · Sessions · Documents" tone="b" />
    <Tag x={192} y={246} text="تراکنش و سازگاری" tone="a" w={140} />
    <Tag x={568} y={246} text="مقیاس و دسترس‌پذیری" tone="b" w={156} />
  </>;
}

function StreamAnalytics({ marker }: { marker: string }) {
  return <>
    <Flow marker={marker} y={94} start={18} w={124} h={82} gap={25} nodes={[
      { label: 'رویدادها', sub: 'Posts · Clicks', tone: 'a' },
      { label: 'پیام‌گزار', sub: 'Broker / Queue', tone: 'b' },
      { label: 'پردازش جریانی', sub: 'Window · Join', tone: 'c' },
      { label: 'تحلیل زنده', sub: 'Metrics · Alerts', tone: 'a' },
      { label: 'داشبورد', sub: 'Live insights', tone: 'b' },
    ]} />
    <Tag x={380} y={220} text="Partitioning · Backpressure · Exactly-once" tone="c" w={270} />
  </>;
}

function PersonalizationBalance({ marker }: { marker: string }) {
  return <>
    <NodeBox x={24} y={102} w={126} label="پروفایل کاربر" sub="Interests · History" tone="a" />
    <Arrow x1={150} y1={141} x2={196} y2={141} marker={marker} tone="a" />
    <NodeBox x={198} y={102} w={132} label="رتبه‌بندی محتوا" sub="Relevance score" tone="a" />
    <Arrow x1={330} y1={141} x2={376} y2={141} marker={marker} tone="b" />
    <NodeBox x={378} y={102} w={132} label="تنوع‌بخشی" sub="Diversity constraint" tone="b" />
    <Arrow x1={510} y1={141} x2={556} y2={141} marker={marker} tone="b" />
    <NodeBox x={558} y={102} w={178} label="خوراک متعادل" sub="Relevant + Diverse" tone="c" />
    <CurveArrow d="M650 181 V214 H265 V181" marker={marker} tone="c" dashed />
    <Tag x={460} y={214} text="بازخورد با کنترل تنوع" tone="c" w={160} />
  </>;
}

function LinkPrediction({ marker }: { marker: string }) {
  const nodes: GraphNode[] = [
    { id: 'a', x: 115, y: 100, label: 'A', tone: 'a' }, { id: 'b', x: 180, y: 72, label: 'B', tone: 'a' },
    { id: 'c', x: 185, y: 150, label: 'C', tone: 'b' }, { id: 'd', x: 270, y: 102, label: 'D', tone: 'b' },
    { id: 'e', x: 345, y: 72, label: 'E', tone: 'c' }, { id: 'f', x: 350, y: 150, label: 'F', tone: 'c' },
  ];
  return <>
    <Graph nodes={nodes} edges={[{ from: 'a', to: 'b', tone: 'a' }, { from: 'a', to: 'c', tone: 'a' }, { from: 'b', to: 'd', tone: 'b' }, { from: 'c', to: 'd', tone: 'b' }, { from: 'd', to: 'e', tone: 'c' }, { from: 'd', to: 'f', tone: 'c' }]} marker={marker} />
    <path d="M180 72 Q245 15 350 72" stroke="var(--c)" strokeWidth="2.5" strokeDasharray="6 5" fill="none" />
    <Tag x={265} y={37} text="پیوند ناموجودِ محتمل" tone="c" w={160} />
    <NodeBox x={465} y={70} w={270} h={56} label="ویژگی‌های ساختاری" sub="Common Neighbors · Jaccard · Adamic–Adar" tone="a" />
    <Arrow x1={465} y1={98} x2={430} y2={98} marker={marker} tone="b" />
    <NodeBox x={465} y={150} w={270} h={56} label="امتیاز و رتبه‌بندی" sub="Temporal split · Precision@K" tone="b" />
    <Arrow x1={600} y1={126} x2={600} y2={150} marker={marker} tone="c" />
  </>;
}

function BotDetection({ marker }: { marker: string }) {
  return <>
    <NodeBox x={22} y={78} w={160} h={66} label="نشانه‌های رفتاری" sub="زمان‌بندی · متن · تعامل" tone="a" />
    <NodeBox x={22} y={158} w={160} h={66} label="نشانه‌های گرافی" sub="همسایگی · خوشه · درجه" tone="b" />
    <Arrow x1={182} y1={111} x2={230} y2={134} marker={marker} tone="a" />
    <Arrow x1={182} y1={191} x2={230} y2={165} marker={marker} tone="b" />
    <NodeBox x={232} y={108} w={154} h={82} label="استخراج ویژگی" sub="Graph features" tone="c" />
    <Arrow x1={386} y1={149} x2={430} y2={149} marker={marker} tone="a" />
    <NodeBox x={432} y={108} w={130} h={82} label="طبقه‌بند" sub="Risk score" tone="a" />
    <Arrow x1={562} y1={149} x2={606} y2={149} marker={marker} tone="b" />
    <NodeBox x={608} y={108} w={130} h={82} label="بازبینی انسانی" sub="Review / Appeal" tone="b" />
    <Tag x={495} y={224} text="کنترل مثبت کاذب" tone="c" w={142} />
  </>;
}

function SybilDefense({ marker }: { marker: string }) {
  const nodes: GraphNode[] = [
    { id: 't1', x: 90, y: 92, label: 'T1', tone: 'b' }, { id: 't2', x: 132, y: 64, label: 'T2', tone: 'b' }, { id: 't3', x: 134, y: 126, label: 'T3', tone: 'b' },
    { id: 't4', x: 205, y: 92, label: 'T4', tone: 'b' }, { id: 'border', x: 310, y: 92, label: 'G', tone: 'a', r: 18 },
    { id: 's1', x: 420, y: 62, label: 'S1', tone: 'c' }, { id: 's2', x: 465, y: 92, label: 'S2', tone: 'c' }, { id: 's3', x: 420, y: 126, label: 'S3', tone: 'c' },
    { id: 's4', x: 550, y: 62, label: 'S4', tone: 'c' }, { id: 's5', x: 595, y: 92, label: 'S5', tone: 'c' }, { id: 's6', x: 550, y: 126, label: 'S6', tone: 'c' },
  ];
  return <>
    <rect x="28" y="42" width="242" height="128" rx="18" fill="var(--b)" fillOpacity=".05" stroke="var(--b)" strokeOpacity=".45" strokeDasharray="5 4" />
    <rect x="352" y="42" width="370" height="128" rx="18" fill="var(--c)" fillOpacity=".06" stroke="var(--c)" strokeOpacity=".5" strokeDasharray="5 4" />
    <Graph nodes={nodes} edges={[
      { from: 't1', to: 't2', tone: 'b' }, { from: 't1', to: 't3', tone: 'b' }, { from: 't2', to: 't4', tone: 'b' }, { from: 't3', to: 't4', tone: 'b' },
      { from: 't4', to: 'border', tone: 'a' }, { from: 'border', to: 's2', tone: 'a', dashed: true },
      { from: 's1', to: 's2', tone: 'c' }, { from: 's2', to: 's3', tone: 'c' }, { from: 's1', to: 's3', tone: 'c' },
      { from: 's2', to: 's5', tone: 'c' }, { from: 's4', to: 's5', tone: 'c' }, { from: 's5', to: 's6', tone: 'c' }, { from: 's4', to: 's6', tone: 'c' },
    ]} marker={marker} />
    <text x="145" y="194" textAnchor="middle" className="diagram-node-label">ناحیه مورد اعتماد</text>
    <text x="535" y="194" textAnchor="middle" className="diagram-node-label">هویت‌های جعلی / Sybil</text>
    <Tag x={380} y={230} text="مرز اعتماد · پیمایش تصادفی · اعتبارسنجی" tone="a" w={260} />
  </>;
}

function SocialGraphModel({ marker }: { marker: string }) {
  const nodes: GraphNode[] = [
    { id: 'a', x: 120, y: 112, label: 'A', tone: 'a' }, { id: 'b', x: 200, y: 68, label: 'B', tone: 'b' },
    { id: 'c', x: 200, y: 156, label: 'C', tone: 'c' }, { id: 'd', x: 285, y: 112, label: 'D', tone: 'a' },
    { id: 'e', x: 365, y: 68, label: 'E', tone: 'b' }, { id: 'f', x: 365, y: 156, label: 'F', tone: 'c' },
  ];
  return <>
    <Graph nodes={nodes} edges={[{ from: 'a', to: 'b', tone: 'a' }, { from: 'a', to: 'c', tone: 'b' }, { from: 'b', to: 'd', tone: 'a' }, { from: 'c', to: 'd', tone: 'c' }, { from: 'd', to: 'e', tone: 'b' }, { from: 'd', to: 'f', tone: 'c' }]} marker={marker} />
    <NodeBox x={470} y={65} w={265} h={62} label="V = مجموعه رأس‌ها" sub="Actors · People · Accounts" tone="a" />
    <NodeBox x={470} y={145} w={265} h={62} label="E = مجموعه یال‌ها" sub="Relations · Interactions" tone="b" />
    <text x="270" y="222" textAnchor="middle" className="diagram-equation">G = (V, E)</text>
  </>;
}

function NodeEdgeMeaning({ marker }: { marker: string }) {
  return <>
    <Graph nodes={[{ id: 'a', x: 180, y: 130, label: 'A', tone: 'a', r: 23 }, { id: 'b', x: 360, y: 130, label: 'B', tone: 'b', r: 23 }, { id: 'c', x: 270, y: 60, label: 'C', tone: 'c', r: 18 }]} edges={[{ from: 'a', to: 'b', tone: 'a' }, { from: 'a', to: 'c', tone: 'c' }, { from: 'c', to: 'b', tone: 'b' }]} marker={marker} />
    <path d="M180 154L120 198" stroke="var(--a)" strokeWidth="1.5" strokeDasharray="4 4" />
    <Tag x={95} y={218} text="گره / Node" tone="a" w={116} />
    <path d="M270 60L370 34" stroke="var(--c)" strokeWidth="1.5" strokeDasharray="4 4" />
    <Tag x={460} y={34} text="گره / Node" tone="c" w={116} />
    <path d="M270 130L420 196" stroke="var(--b)" strokeWidth="1.5" strokeDasharray="4 4" />
    <Tag x={530} y={218} text="یال / Edge" tone="b" w={116} />
    <text x="380" y="244" textAnchor="middle" className="diagram-note">گره = موجودیت؛ یال = رابطه یا تعامل میان موجودیت‌ها</text>
  </>;
}

function GraphRepresentations({ marker }: { marker: string }) {
  const nodes: GraphNode[] = [
    { id: 'a', x: 80, y: 100, label: 'A', tone: 'a' }, { id: 'b', x: 150, y: 60, label: 'B', tone: 'a' },
    { id: 'c', x: 150, y: 140, label: 'C', tone: 'a' }, { id: 'd', x: 220, y: 100, label: 'D', tone: 'a' },
  ];
  return <>
    <Tag x={150} y={36} text="مدل گراف" tone="a" w={100} />
    <Graph nodes={nodes} edges={[{ from: 'a', to: 'b', directed: true, tone: 'a' }, { from: 'a', to: 'c', directed: true, tone: 'a' }, { from: 'b', to: 'd', directed: true, tone: 'a' }, { from: 'c', to: 'd', directed: true, tone: 'a' }]} marker={marker} />
    <path d="M280 55V174" stroke="var(--line)" strokeDasharray="4 4" />
    <Tag x={500} y={36} text="بازنمایی داده" tone="b" w={120} />
    <rect x="320" y="62" width="410" height="54" rx="10" fill="var(--card)" stroke="var(--line)" />
    <text x="342" y="84" className="diagram-node-label">فهرست یال‌ها</text><text x="342" y="101" className="diagram-node-sub">(A,B) · (A,C) · (B,D) · (C,D)</text>
    <rect x="320" y="132" width="410" height="54" rx="10" fill="var(--card)" stroke="var(--line)" />
    <text x="342" y="154" className="diagram-node-label">ماتریس مجاورت</text><text x="342" y="171" className="diagram-node-sub">۰ / ۱ برای نبود یا وجود یال؛ ماتریس جهت‌دار نامتقارن</text>
    <Tag x={420} y={218} text="A—B · بدون جهت" tone="a" w={142} /><Tag x={610} y={218} text="A→B · جهت‌دار" tone="b" w={142} />
  </>;
}

function CentralityComparison({ marker }: { marker: string }) {
  const degreeNodes: GraphNode[] = [
    { id: 'hub', x: 135, y: 112, label: 'H', tone: 'c', r: 18 },
    { id: 'a', x: 78, y: 68, label: '1', tone: 'a' }, { id: 'b', x: 78, y: 156, label: '2', tone: 'a' },
    { id: 'c', x: 192, y: 68, label: '3', tone: 'a' }, { id: 'd', x: 192, y: 156, label: '4', tone: 'a' },
  ];
  const bridgeNodes: GraphNode[] = [
    { id: 'a', x: 292, y: 70, label: '1', tone: 'a' }, { id: 'b', x: 330, y: 112, label: '2', tone: 'a' },
    { id: 'c', x: 292, y: 154, label: '3', tone: 'a' }, { id: 'bridge', x: 390, y: 112, label: 'B', tone: 'c', r: 18 },
    { id: 'd', x: 488, y: 70, label: '4', tone: 'b' }, { id: 'e', x: 450, y: 112, label: '5', tone: 'b' },
    { id: 'f', x: 488, y: 154, label: '6', tone: 'b' },
  ];
  const closeNodes: GraphNode[] = [
    { id: 'center', x: 640, y: 112, label: 'C', tone: 'c', r: 18 },
    { id: 'a', x: 584, y: 68, label: '1', tone: 'a' }, { id: 'b', x: 584, y: 156, label: '2', tone: 'a' },
    { id: 'c', x: 696, y: 68, label: '3', tone: 'b' }, { id: 'd', x: 696, y: 156, label: '4', tone: 'b' },
    { id: 'e', x: 640, y: 42, label: '5', tone: 'a' }, { id: 'f', x: 640, y: 182, label: '6', tone: 'b' },
  ];
  return <>
    <Tag x={135} y={35} text="درجه · Degree" tone="a" w={136} />
    <Graph nodes={degreeNodes} edges={[
      { from: 'hub', to: 'a', tone: 'a' }, { from: 'hub', to: 'b', tone: 'a' },
      { from: 'hub', to: 'c', tone: 'a' }, { from: 'hub', to: 'd', tone: 'a' },
    ]} marker={marker} nodeRadius={13} />
    <path d="M258 54V192 M520 54V192" stroke="var(--line)" strokeDasharray="4 4" />
    <Tag x={390} y={35} text="بینابینی · Betweenness" tone="b" w={176} />
    <Graph nodes={bridgeNodes} edges={[
      { from: 'a', to: 'b', tone: 'a' }, { from: 'b', to: 'c', tone: 'a' }, { from: 'a', to: 'c', tone: 'a' },
      { from: 'b', to: 'bridge', tone: 'c' }, { from: 'bridge', to: 'e', tone: 'c' },
      { from: 'd', to: 'e', tone: 'b' }, { from: 'e', to: 'f', tone: 'b' }, { from: 'd', to: 'f', tone: 'b' },
    ]} marker={marker} nodeRadius={12} />
    <Tag x={640} y={35} text="نزدیکی · Closeness" tone="c" w={158} />
    <Graph nodes={closeNodes} edges={[
      { from: 'center', to: 'a', tone: 'a' }, { from: 'center', to: 'b', tone: 'a' },
      { from: 'center', to: 'c', tone: 'b' }, { from: 'center', to: 'd', tone: 'b' },
      { from: 'center', to: 'e', tone: 'c' }, { from: 'center', to: 'f', tone: 'c' },
    ]} marker={marker} nodeRadius={12} />
    <text x="380" y="226" textAnchor="middle" className="diagram-note">درجه: تعداد پیوندها · بینابینی: نقش واسطه · نزدیکی: میانگین فاصله تا سایر گره‌ها</text>
  </>;
}

function SnaWorkflow({ marker }: { marker: string }) {
  return <>
    <Flow marker={marker} y={96} start={20} w={128} h={78} gap={24} nodes={[
      { label: 'پرسش پژوهش', sub: 'Research question', tone: 'a' },
      { label: 'گردآوری داده', sub: 'Data collection', tone: 'b' },
      { label: 'ساخت گراف', sub: 'Network model', tone: 'c' },
      { label: 'محاسبه شاخص‌ها', sub: 'Metrics & patterns', tone: 'a' },
      { label: 'تفسیر و اقدام', sub: 'Insight / Action', tone: 'b' },
    ]} />
    <CurveArrow d="M680 184 V215 H80 V184" marker={marker} tone="c" dashed />
    <Tag x={380} y={215} text="اعتبارسنجی و بازنگری تحلیل" tone="c" w={190} />
  </>;
}

function InfluencerAnalysis({ marker }: { marker: string }) {
  const factors = [
    { y: 78, label: 'دسترسی / Reach', tone: 'a' as Tone, width: 164 },
    { y: 111, label: 'تعامل / Engagement', tone: 'b' as Tone, width: 214 },
    { y: 144, label: 'پل‌بودن / Brokerage', tone: 'c' as Tone, width: 184 },
    { y: 177, label: 'اعتبار / Credibility', tone: 'a' as Tone, width: 194 },
  ];
  return <>
    <NodeBox x={24} y={112} w={128} h={78} label="کاربر" sub="Candidate" tone="a" />
    <Arrow x1={152} y1={151} x2={200} y2={151} marker={marker} tone="b" />
    <text x="224" y="57" className="diagram-section-label">ابعاد نفوذ</text>
    {factors.map((f) => <g key={f.label}>
      <rect x="206" y={f.y} width={f.width} height="22" rx="7" fill={toneVar(f.tone)} fillOpacity=".13" stroke={toneVar(f.tone)} strokeOpacity=".35" />
      <text x={206 + f.width / 2} y={f.y + 15} textAnchor="middle" className="diagram-node-sub">{f.label}</text>
    </g>)}
    <path d="M420 128H468V151H502" fill="none" stroke="var(--b)" strokeWidth="2" />
    <Arrow x1={468} y1={151} x2={502} y2={151} marker={marker} tone="b" />
    <NodeBox x={504} y={111} w={112} h={80} label="امتیاز ترکیبی" sub="Influence score" tone="c" />
    <Arrow x1={616} y1={151} x2={652} y2={151} marker={marker} tone="a" />
    <NodeBox x={654} y={111} w={84} h={80} label="رتبه" sub="Rank" tone="a" />
    <Tag x={580} y={222} text="دنبال‌کننده ≠ نفوذ" tone="c" w={156} />
  </>;
}


const additionalDiagrams: Record<string, { nodes: DiagramNode[]; note: string }> = {
  'cps-1': { nodes: [
    { label: 'فرایند فیزیکی', sub: 'Layer 1 · Elevator', tone: 'a' },
    { label: 'حسگر و عملگر', sub: 'Layer 2 · I/O', tone: 'b' },
    { label: 'کنترل بلادرنگ', sub: 'Layer 3 · Control', tone: 'c' },
    { label: 'داده و تحلیل', sub: 'Layer 4 · Data', tone: 'a' },
  ], note: 'تقسیم‌بندی چهارلایه آموزشی؛ نه یک استاندارد یگانه برای همه CPSها' },
  'cps-2': { nodes: [
    { label: 'داده حسگر', sub: 'Measurement', tone: 'a' },
    { label: 'تحلیل و تصمیم', sub: 'Information', tone: 'c' },
    { label: 'کنترل‌گر محلی', sub: 'Safety checks', tone: 'b' },
    { label: 'عملگر فیزیکی', sub: 'Actuation', tone: 'a' },
  ], note: 'بازگشت اطلاعات/فرمان با انتقال انرژی فیزیکی یکسان نیست' },
  'cps-3': { nodes: [
    { label: 'پیشگیری', sub: 'Prevention', tone: 'a' },
    { label: 'تشخیص', sub: 'Detection', tone: 'b' },
    { label: 'تحمل خطا', sub: 'Fault tolerance', tone: 'c' },
    { label: 'بازیابی', sub: 'Recovery', tone: 'a' },
  ], note: 'تاب‌آوری از طراحی تا بازیابی و یادگیری پس از رخداد ادامه دارد' },
  'cps-4': { nodes: [
    { label: 'خطای مالی', sub: 'Accounting', tone: 'a' },
    { label: 'ممیزی و اصلاح', sub: 'Review / correction', tone: 'b' },
    { label: 'خطای پروازی', sub: 'Flight control', tone: 'c' },
    { label: 'ایمنی حیاتی', sub: 'Safety assurance', tone: 'a' },
  ], note: 'شدت پیامد، زمان واکنش و امکان اصلاح، سطح اطمینان‌بخشی را تعیین می‌کند' },
  'cps-5': { nodes: [
    { label: 'محاسبات', sub: 'Software', tone: 'a' },
    { label: 'فرایند فیزیکی', sub: 'Physical process', tone: 'b' },
    { label: 'حس و عمل', sub: 'Sensing / actuation', tone: 'c' },
    { label: 'تعامل یکپارچه', sub: 'CPS', tone: 'a' },
  ], note: 'نرم‌افزار صرف، بدون تعامل معنادار با فرایند فیزیکی، به‌تنهایی CPS نیست' },
  'cps-6': { nodes: [
    { label: 'تأخیر شبکه', sub: 'Stale data', tone: 'c' },
    { label: 'اعتبارسنجی زمان', sub: 'Age / timeout', tone: 'a' },
    { label: 'کنترل محلی', sub: 'On-board control', tone: 'b' },
    { label: 'حالت ایمن', sub: 'Degraded mode', tone: 'a' },
  ], note: 'سلامت کنترل‌گر به‌تنهایی سلامت کل سامانه را تضمین نمی‌کند' },
  'cps-7': { nodes: [
    { label: 'اندازه‌گیری', sub: 'Sensor', tone: 'a' },
    { label: 'مدل فیزیکی', sub: 'Mass / energy', tone: 'b' },
    { label: 'باقیمانده مدل', sub: 'Residual', tone: 'c' },
    { label: 'هشدار و ایمن‌سازی', sub: 'Alarm / safe state', tone: 'a' },
  ], note: 'مقایسه اندازه‌گیری با قیود فیزیکی و عدم‌قطعیت مدل' },
  'rm-1': { nodes: [
    { label: 'حوزه علاقه', sub: 'Broad interest', tone: 'a' },
    { label: 'موضوع محدود', sub: 'Focused topic', tone: 'b' },
    { label: 'مرور منابع', sub: 'Literature gap', tone: 'c' },
    { label: 'بیان مسئله', sub: 'Problem', tone: 'a' },
    { label: 'پرسش پژوهش', sub: 'Research question', tone: 'b' },
  ], note: 'مسئله باید مهم، مستند، محدود و با روش علمی قابل بررسی باشد' },
  'bd2-1': { nodes: [
    { label: 'ورود داده', sub: 'Ingestion', tone: 'a' },
    { label: 'پردازش موازی', sub: 'Compute', tone: 'b' },
    { label: 'شبکه و حافظه', sub: 'I/O bottlenecks', tone: 'c' },
    { label: 'پایش کارایی', sub: 'p95 / p99', tone: 'a' },
  ], note: 'گلوگاه را اندازه بگیرید؛ سپس بخش واقعیِ محدودکننده را بهینه کنید' },
  'bd2-2': { nodes: [
    { label: 'زیرساخت داخلی', sub: 'On-premises', tone: 'a' },
    { label: 'منابع ابری', sub: 'Elastic cloud', tone: 'b' },
    { label: 'اثبات مفهوم', sub: 'PoC / workload', tone: 'c' },
    { label: 'هزینه و ریسک', sub: 'Governance', tone: 'a' },
  ], note: 'سرعت راه‌اندازی و کشسانی را با هزینه کل و حاکمیت داده بسنجید' },
  'bd2-3': { nodes: [
    { label: 'داده خام', sub: 'Immutable layer', tone: 'a' },
    { label: 'اعتبارسنجی', sub: 'Rules / profiling', tone: 'b' },
    { label: 'پاک‌سازی', sub: 'Correct / quarantine', tone: 'c' },
    { label: 'کیفیت و ردیابی', sub: 'Lineage', tone: 'a' },
  ], note: 'تغییرات باید قابل ردیابی باشند؛ داده پرت را بی‌دلیل حذف نکنید' },
  'sn2-1': { nodes: [
    { label: 'بازیابی', sub: 'Retrieval', tone: 'a' },
    { label: 'نامزدها', sub: 'Candidates', tone: 'b' },
    { label: 'رتبه‌بندی', sub: 'Ranking model', tone: 'c' },
    { label: 'توضیح و لاگ', sub: 'Explainability', tone: 'a' },
  ], note: 'معماری چندمرحله‌ای، بودجه تأخیر و ثبت علت تصمیم' },
  'sn2-2': { nodes: [
    { label: 'متن و تصویر', sub: 'Multimodal input', tone: 'a' },
    { label: 'منبع و گراف', sub: 'Context', tone: 'b' },
    { label: 'ادغام مدل', sub: 'Fusion', tone: 'c' },
    { label: 'امتیاز و بررسی', sub: 'Human review', tone: 'a' },
  ], note: 'مدل، ریسک را برآورد می‌کند؛ راستی‌آزمایی انسانی همچنان مهم است' },
  'sn2-3': { nodes: [
    { label: 'ویژگی گره', sub: 'Node features', tone: 'a' },
    { label: 'پیام همسایه', sub: 'Message passing', tone: 'b' },
    { label: 'تجمیع', sub: 'Aggregation', tone: 'c' },
    { label: 'نمایش گره', sub: 'Embedding', tone: 'a' },
  ], note: 'ساختار رابطه‌ای در فرایند یادگیری حفظ می‌شود' },
  'sn2-4': { nodes: [
    { label: 'داده محلی', sub: 'On device', tone: 'a' },
    { label: 'آموزش محلی', sub: 'Local training', tone: 'b' },
    { label: 'تجمیع امن', sub: 'Secure aggregation', tone: 'c' },
    { label: 'مدل سراسری', sub: 'Global model', tone: 'a' },
  ], note: 'داده خام محلی می‌ماند؛ به‌روزرسانی‌ها نیز باید محافظت شوند' },
  'sn2-5': { nodes: [
    { label: 'رفتار همسایه‌ها', sub: 'Social exposure', tone: 'a' },
    { label: 'آستانه فردی', sub: 'Threshold', tone: 'b' },
    { label: 'پذیرش رفتار', sub: 'Adoption', tone: 'c' },
    { label: 'آبشار انتشار', sub: 'Cascade', tone: 'a' },
  ], note: 'توزیع آستانه‌ها و توپولوژی شبکه بر نتیجه انتشار اثر می‌گذارند' },
  'sn2-6': { nodes: [
    { label: 'حاکمیت ریسک', sub: 'Govern', tone: 'a' },
    { label: 'حفاظت', sub: 'Protect', tone: 'b' },
    { label: 'تشخیص', sub: 'Detect', tone: 'c' },
    { label: 'پاسخ و بازیابی', sub: 'Respond / Recover', tone: 'a' },
  ], note: 'امنیت و حریم خصوصی باید در کل چرخه عمر سامانه دیده شوند' },
  'sn2-7': { nodes: [
    { label: 'رفتار و زمان', sub: 'Behavior', tone: 'a' },
    { label: 'ساختار گراف', sub: 'Graph signals', tone: 'b' },
    { label: 'امتیاز ریسک', sub: 'Risk score', tone: 'c' },
    { label: 'کنترل مرحله‌ای', sub: 'Review / friction', tone: 'a' },
  ], note: 'تشخیص چندسیگناله است؛ یک ویژگی منفرد اثبات جعلی‌بودن نیست' },
  'sn2-8': { nodes: [
    { label: 'داده خام محلی', sub: 'Local data', tone: 'a' },
    { label: 'وزن و گرادیان', sub: 'Model updates', tone: 'b' },
    { label: 'خطر استنتاج', sub: 'Leakage risk', tone: 'c' },
    { label: 'DP و تجمیع امن', sub: 'Mitigations', tone: 'a' },
  ], note: 'محلی‌ماندن داده خام، به‌تنهایی تضمین حریم خصوصی نیست' },
  'sn2-9': { nodes: [
    { label: 'تصویر اصلی', sub: 'Original input', tone: 'a' },
    { label: 'تغییر خصمانه', sub: 'Perturbation', tone: 'c' },
    { label: 'مدل', sub: 'Classifier', tone: 'b' },
    { label: 'خروجی اشتباه', sub: 'Misclassification', tone: 'a' },
  ], note: 'تغییر کوچک و هدفمند می‌تواند مرز تصمیم مدل را جابه‌جا کند' },
};

function AdditionalDiagram({ questionId, marker }: { questionId: string; marker: string }) {
  const diagram = additionalDiagrams[questionId];
  if (!diagram) return null;
  const count = diagram.nodes.length;
  const width = count === 5 ? 126 : count === 3 ? 180 : 150;
  const gap = count === 5 ? 22.5 : count === 3 ? 90 : 40;
  return <>
    <Flow marker={marker} nodes={diagram.nodes} y={91} start={20} w={width} h={82} gap={gap} />
    <text x="380" y="221" textAnchor="middle" className="diagram-note">{diagram.note}</text>
  </>;
}

const renderers: Record<string, (marker: string) => ReactNode> = {
  'bd-1': (marker) => <BigDataLifecycle marker={marker} />,
  'bd-2': (marker) => <DescriptiveAnalytics marker={marker} />,
  'bd-3': (marker) => <PredictivePrescriptive marker={marker} />,
  'bd-4': () => <FourVs />,
  'bd-5': () => <DataTypes />,
  'bd-6': (marker) => <MetadataFlow marker={marker} />,
  'cn-1': (marker) => <BetweennessRemoval marker={marker} />,
  'cn-2': (marker) => <DirectedVsUndirected marker={marker} />,
  'cn-3': (marker) => <CommunityDetection marker={marker} />,
  'cn-4': (marker) => <MediaStorage marker={marker} />,
  'cn-5': (marker) => <SqlNoSql marker={marker} />,
  'cn-6': (marker) => <StreamAnalytics marker={marker} />,
  'cn-7': (marker) => <PersonalizationBalance marker={marker} />,
  'cn-8': (marker) => <LinkPrediction marker={marker} />,
  'cn-9': (marker) => <BotDetection marker={marker} />,
  'cn-10': (marker) => <SybilDefense marker={marker} />,
  'cn-11': (marker) => <SocialGraphModel marker={marker} />,
  'cn-12': (marker) => <NodeEdgeMeaning marker={marker} />,
  'cn-13': (marker) => <GraphRepresentations marker={marker} />,
  'cn-14': (marker) => <CentralityComparison marker={marker} />,
  'cn-15': (marker) => <SnaWorkflow marker={marker} />,
  'cn-16': (marker) => <InfluencerAnalysis marker={marker} />,
};

export default function Diagram({ question }: { question: Question }) {
  const rawId = useId();
  const marker = `diagram-arrow-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  if (hasSessionDiagram(question.id)) return <SessionDiagram questionId={question.id} />;
  const renderer = renderers[question.id];
  const hasAdditional = Boolean(additionalDiagrams[question.id]);
  return <figure className="diagram-frame">
    <svg className="diagram-svg" viewBox="0 0 760 260" role="img" aria-label={`نمودار علمی: ${question.title}`}>
      <defs>
        <marker id={`${marker}-a`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10Z" fill="var(--a)" />
        </marker>
        <marker id={`${marker}-b`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10Z" fill="var(--b)" />
        </marker>
        <marker id={`${marker}-c`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10Z" fill="var(--c)" />
        </marker>
        <linearGradient id={`${marker}-wash`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--a)" stopOpacity=".07" />
          <stop offset="1" stopColor="var(--b)" stopOpacity=".025" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="758" height="258" rx="16" fill={`url(#${marker}-wash)`} stroke="var(--line)" />
      <text x="22" y="25" className="diagram-eyebrow">ACADEMIC VISUAL</text>
      <text x="738" y="27" textAnchor="end" className="diagram-heading">{question.id.toUpperCase()} · مدل مفهومی</text>
      <line x1="22" y1="39" x2="738" y2="39" stroke="var(--line)" />
      {renderer ? renderer(marker) : hasAdditional ? <AdditionalDiagram questionId={question.id} marker={marker} /> : (
        <text x="380" y="140" textAnchor="middle" className="diagram-note">
          برای این پرسش هنوز نمودار اختصاصی تعریف نشده است.
        </text>
      )}
    </svg>
    <figcaption>{question.title} <span>/ Scientific concept diagram</span></figcaption>
  </figure>;
}
