import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, ArrowDownRight, ArrowUpRight, Beaker, Check, ChevronDown, CircleHelp, Droplets, FileCheck2, FlaskConical, Leaf, Menu, Microscope, RotateCcw, ShieldCheck, Waves, X, AlertTriangle, Printer } from 'lucide-react';
import { assessWater, parameterInfo, waterSamples } from './data/waterSamples';

const reveal = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: .55 } } };
const stagger = { visible: { transition: { staggerChildren: .09 } } };

function Brand() {
  return <a href="#top" className="brand"><span className="brand-mark"><Droplets size={23}/></span><span><b>AquaLab</b><small>ПРИКАРПАТТЯ</small></span></a>;
}
function Heading({ eyebrow, title, copy }) {
  return <motion.div variants={reveal} className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{copy && <p>{copy}</p>}</motion.div>;
}
function App() {
  const [menu, setMenu] = useState(false);
  const [sample, setSample] = useState('spring');
  const [name, setName] = useState(waterSamples[0].name);
  const [values, setValues] = useState({ ...waterSamples[0].values });
  const [custom, setCustom] = useState(false);
  const [report, setReport] = useState(false);
  const [error, setError] = useState('');
  const assessed = useMemo(() => assessWater(values), [values]);
  const flagged = assessed.filter(x => x.within === false);
  const selectSample = s => {
    setSample(s.id); setName(s.name); setValues({ ...s.values }); setCustom(false); setReport(false); setError('');
  };
  const analyze = e => {
    e.preventDefault();
    if (!name.trim() || parameterInfo.some(p => values[p.key] === '' || !Number.isFinite(Number(values[p.key])) || Number(values[p.key]) < 0)) {
      setError('Перевірте назву та всі шість числових значень.'); return;
    }
    setError(''); setReport(true);
  };
  const reset = () => { setReport(false); setError(''); };
  const nav = [['#about','Про AquaLab'],['#indicators','Показники'],['#simulator','Симулятор'],['#approach','Підхід'],['#faq','FAQ']];
  return <div id="top" className="app-shell">
    <header className="header"><div className="container nav-wrap"><Brand/><nav className={menu ? 'nav-links open' : 'nav-links'}>{nav.map(([href,label])=><a key={href} href={href} onClick={()=>setMenu(false)}>{label}</a>)}</nav><a className="nav-cta" href="#simulator">Дослідити зразок <ArrowUpRight size={16}/></a><button className="menu-toggle" onClick={()=>setMenu(!menu)} aria-label="Перемкнути меню" aria-expanded={menu}>{menu?<X/>:<Menu/>}</button></div></header>
    <main>
      <section className="hero">
        <div className="hero-glow"/><div className="hero-grid"/>
        <div className="container hero-layout">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="hero-copy">
            <motion.div variants={reveal} className="eyebrow"><span className="eyebrow-dot"/> НАУКА · ВОДА · ПРИКАРПАТТЯ</motion.div>
            <motion.h1 variants={reveal}>Аналізуємо воду — <em>турбуємось про майбутнє.</em></motion.h1>
            <motion.p variants={reveal}>Досліджуємо, як формується якість води. Пояснюємо її ключові показники, показуємо взаємозв’язки та перетворюємо складні дані на зрозумілі висновки.</motion.p>
            <motion.div variants={reveal} className="hero-actions"><a className="button button-primary" href="#simulator">Відкрити симулятор <ArrowUpRight size={17}/></a><a className="button button-ghost" href="#about">Про проєкт <ArrowDownRight size={17}/></a></motion.div>
            <motion.div variants={reveal} className="hero-meta"><span><ShieldCheck size={16}/> Науково орієнтований підхід</span><span><MapPinIcon/> Івано-Франківщина</span></motion.div>
          </motion.div>
          <motion.div className="hero-art" initial={{opacity:0,scale:.92}} animate={{opacity:1,scale:1}} transition={{duration:.9}}>
            <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-orbit orbit-three"/>
            <div className="art-core"><div className="core-drop"><Droplets size={54}/></div><span>AQUALAB</span><small>WATER SCIENCE</small></div>
            <div className="data-chip chip-a"><small>pH</small><b>7.2</b><i>водневий показник</i></div>
            <div className="data-chip chip-b"><small>Fe</small><b>0.08</b><i>залізо · мг/л</i></div>
            <div className="data-chip chip-c"><small>NO₃⁻</small><b>8</b><i>нітрати · мг/л</i></div>
            <div className="art-caption"><span/> МОДЕЛЬ ДОСЛІДЖЕННЯ ВОДИ</div>
          </motion.div>
        </div>
        <div className="hero-bottom"><span>01 / ДОСЛІДЖУЄМО</span><span>Чиста вода — життя</span></div>
      </section>
      <section id="about" className="section"><div className="container"><div className="about-grid"><Heading eyebrow="01 — ПРО ПРОЄКТ" title="Вода має свою історію. Ми вчимося її читати." copy="Прозорість і смак не розкривають повного складу води. Щоб зрозуміти її властивості, потрібні вимірювання, контекст і уважна інтерпретація результатів."/><div className="about-note"><span className="note-icon"><Microscope size={21}/></span><p>AquaLab Прикарпаття поєднує науково-популярний контент, інтерактивні моделі та візуальне пояснення показників якості води.</p><span className="note-line"/></div></div>
        <motion.div className="feature-grid" initial="hidden" whileInView="visible" viewport={{once:true,amount:.15}} variants={stagger}>
          {[{icon:FlaskConical,n:'01',title:'Пояснюємо склад',copy:'Розбираємо фізико-хімічні параметри та їхню роль у характеристиці води.'},{icon:Activity,n:'02',title:'Показуємо взаємозв’язки',copy:'Допомагаємо зрозуміти, як окремі показники впливають на загальну картину.'},{icon:Leaf,n:'03',title:'Формуємо відповідальність',copy:'Підтримуємо культуру дбайливого ставлення до водних ресурсів регіону.'}].map(item=><motion.article variants={reveal} className="feature-card" key={item.n}><div className="feature-top"><span>{item.n}</span><item.icon size={23}/></div><h3>{item.title}</h3><p>{item.copy}</p><div className="feature-rule"/></motion.article>)}
        </motion.div></div></section>
      <section id="indicators" className="section section-muted"><div className="container"><Heading eyebrow="02 — ПАРАМЕТРИ" title="Що може розповісти вода?" copy="Кожен показник описує окрему властивість. Для повноцінної оцінки потрібен комплекс лабораторних вимірювань, а не один параметр."/><div className="indicator-grid">{parameterInfo.map((p,i)=><article className="indicator-card" key={p.key}><div className="indicator-top"><b>{p.symbol}</b><span>0{i+1}</span></div><h3>{p.label}</h3><p>{p.description}</p><small>ОДИНИЦЯ ВИМІРУ · {p.unit}</small></article>)}</div></div></section>
      <section id="simulator" className="section"><div className="container"><Heading eyebrow="03 — ІНТЕРАКТИВНА МОДЕЛЬ" title="Дослідіть умовний зразок" copy="Оберіть сценарій або введіть власні значення. Модель покаже, як можна структурувати та попередньо інтерпретувати дані."/>
        <div className="simulator"><div className="sim-head"><div className="sim-title"><span><Beaker size={21}/></span><div><b>Модель аналізу води</b><small>INTERACTIVE WATER MODEL / 1.0</small></div></div><span className="demo-label"><i/> НАВЧАЛЬНИЙ РЕЖИМ</span></div>
          <div className="sim-body"><aside className="sim-sidebar"><div className="tab-row"><button className={!custom?'active':''} onClick={()=>{setCustom(false);selectSample(waterSamples.find(s=>s.id===sample)||waterSamples[0]);}}>Зразки</button><button className={custom?'active':''} onClick={()=>{setCustom(true);setSample('custom');setName('Власний зразок');reset();}}>Власні дані</button></div>
            {!custom?<div className="sample-list">{waterSamples.map(s=><button key={s.id} className={sample===s.id?'sample active':'sample'} onClick={()=>selectSample(s)}><span className="sample-dot"/><span><b>{s.name}</b><small>{s.place}</small></span><ChevronDown size={15}/></button>)}</div>:<div className="custom-hint">Введіть назву зразка та шість числових значень. Для десяткових дробів використовуйте крапку.</div>}
            <div className="sim-side-foot"><span><CircleHelp size={15}/> Як це працює?</span><p>Усі дані в моделі умовні та призначені для демонстрації логіки інтерпретації.</p></div>
          </aside>
          <form className="sim-form" onSubmit={analyze}><div className="form-title"><div><span>ВХІДНІ ДАНІ</span><h3>Параметри зразка</h3></div><button type="button" className="reset-button" onClick={()=>{selectSample(waterSamples[0]);}}><RotateCcw size={14}/> Скинути</button></div>
            <label className="field full-field"><span>Назва зразка</span><input maxLength={80} value={name} onChange={e=>setName(e.target.value)} /></label>
            <div className="fields-grid">{parameterInfo.map(p=><label className="field" key={p.key}><span>{p.label} <small>({p.unit})</small></span><input type="number" min="0" step="any" required value={values[p.key]} onChange={e=>setValues(old=>({...old,[p.key]:e.target.value}))}/></label>)}</div>
            {error&&<p className="form-error" role="alert">{error}</p>}
            <div className="form-bottom"><p>Після запуску буде сформовано демонстраційний звіт.</p><button className="button button-primary" type="submit">Сформувати звіт <ArrowUpRight size={16}/></button></div>
          </form></div>
          {report&&<div className="report"><div className="report-head"><div><span className="eyebrow">РЕЗУЛЬТАТ МОДЕЛЮВАННЯ</span><h3>Паспорт умовного зразка</h3><p>{name} · {new Date().toLocaleDateString('uk-UA')}</p></div><button className="reset-button" onClick={()=>window.print()}><Printer size={15}/> Друк</button></div>
            <div className="result-grid">{assessed.map(p=><div className="result-item" key={p.key}><span>{p.label}</span><b>{p.value} <small>{p.unit}</small></b><em className={p.within===null?'neutral':p.within?'ok':'warn'}>{p.within===null?'Довідково':p.within?'У межах орієнтира':'Поза орієнтиром'}</em></div>)}</div>
            <div className="report-note">{flagged.length?<><AlertTriangle size={18}/><p>У цьому умовному сценарії {flagged.length} показник(и) виходить за використаний навчальний орієнтир. Це не є висновком про безпечність або небезпечність води.</p></>:<><Check size={18}/><p>У межах цієї спрощеної моделі показники не виходять за задані орієнтири. Це не підтверджує безпечність води.</p></>}</div>
          </div>}
        </div>
        <p className="sim-disclaimer">Важливо: це навчальна модель з умовними даними та спрощеними орієнтирами. Вона не проводить реальних вимірювань, не є лабораторним висновком і не замінює аналіз акредитованої лабораторії.</p>
      </div></section>
      <section id="approach" className="section section-muted"><div className="container"><Heading eyebrow="04 — МЕТОДОЛОГІЯ" title="Від вимірювання — до обґрунтованого висновку" copy="Надійна оцінка якості води потребує послідовного процесу. Інтерактивна модель демонструє його загальну логіку."/><div className="process-grid">{[{n:'01',title:'Відбір проби',copy:'Визначення джерела, умов і коректного способу відбору.'},{n:'02',title:'Лабораторні вимірювання',copy:'Використання відповідних методик і перевіреного обладнання.'},{n:'03',title:'Інтерпретація',copy:'Порівняння результатів із чинними нормативами та контекстом.'}].map(x=><div className="process-step" key={x.n}><span>{x.n}</span><div><h3>{x.title}</h3><p>{x.copy}</p></div></div>)}</div><div className="standards-note"><ShieldCheck size={20}/><p>Нормативні документи та методики можуть оновлюватися. Для практичних рішень слід перевіряти чинні вимоги МОЗ України та звертатися до компетентних лабораторій.</p></div></div></section>
      <section id="faq" className="section"><div className="container faq-layout"><Heading eyebrow="05 — ПОШИРЕНІ ПИТАННЯ" title="Що варто знати перед початком?"/><div className="faq-list">{[{q:'Чи проводить AquaLab реальний аналіз води?',a:'Ні. Цей вебпроєкт має інформаційний та демонстраційний характер. Він не приймає проби й не виконує лабораторних вимірювань.'},{q:'Чи можна за симулятором визначити, чи безпечна вода?',a:'Ні. Симулятор працює з умовними даними та обмеженим набором показників. Висновок про безпечність потребує повного лабораторного дослідження.'},{q:'Навіщо потрібні різні показники?',a:'Кожен параметр описує окрему характеристику. Лише комплексний аналіз дає змогу оцінити воду з урахуванням джерела та призначення.'}].map((x,i)=><details className="faq-item" key={i}><summary>{x.q}<ChevronDown size={18}/></summary><p>{x.a}</p></details>)}</div></div></section>
    </main>
    <footer className="footer"><div className="container footer-main"><div><Brand/><p>Аналізуємо воду — турбуємось про майбутнє!</p></div><div className="footer-links"><a href="#about">Про проєкт</a><a href="#indicators">Показники</a><a href="#simulator">Симулятор</a><a href="#faq">Питання</a></div><div className="footer-sign">ЧИСТА ВОДА — ЖИТТЯ<span>© {new Date().getFullYear()} AQUALAB ПРИКАРПАТТЯ</span></div></div></footer>
  </div>;
}
function MapPinIcon(){return <Waves size={16}/>;}
export default App;
