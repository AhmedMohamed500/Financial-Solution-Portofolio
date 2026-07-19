"use client";

import { useEffect, useRef, useState } from "react";
import { NextIntlClientProvider } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft, ArrowRight, ArrowUpRight, BarChart3, Boxes, BrainCircuit, Building2,
  ChartNoAxesCombined, Check, ChevronDown, CirclePlay, Factory, Globe2, HeartPulse,
  Landmark, Menu, Moon, MousePointer2, PlugZap, ShoppingBag, Sparkles, Sun, Utensils,
  Workflow, X, Zap,
} from "lucide-react";
import { articles, industries, nav, process, projects, services, stats, technologies, testimonials, type Locale } from "./site-data";

const iconMap = { HeartPulse, Utensils, ShoppingBag, Factory, Landmark, ChartNoAxesCombined, Boxes, Workflow, BrainCircuit, PlugZap };

export function StudioShowroom() {
  const [locale, setLocale] = useState<Locale>("en");
  const [light, setLight] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [industry, setIndustry] = useState(0);
  const [project, setProject] = useState(0);
  const [compare, setCompare] = useState(52);
  const rootRef = useRef<HTMLElement>(null);
  const t = <T extends { en: string; ar: string }>(value: T) => value[locale];
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;

  useEffect(() => {
    const saved = window.localStorage.getItem("fss-locale") as Locale | null;
    if (saved === "ar" || saved === "en") setLocale(saved);
    setLight(window.localStorage.getItem("fss-theme") === "light");
  }, []);

  const switchLanguage = () => {
    const next = locale === "en" ? "ar" : "en";
    setLocale(next); window.localStorage.setItem("fss-locale", next);
  };
  const switchTheme = () => {
    setLight((v) => { window.localStorage.setItem("fss-theme", String(!v)); return !v; });
  };
  const moveGlow = (event: React.MouseEvent<HTMLElement>) => {
    rootRef.current?.style.setProperty("--mouse-x", `${event.clientX}px`);
    rootRef.current?.style.setProperty("--mouse-y", `${event.clientY}px`);
  };

  const currentIndustry = industries[industry];
  const currentProject = projects[project];
  const projectImages: Record<string, string> = {
    atlas: "/atlas-control-center.png",
    harvest: "/erp-operations-dashboard.png",
    "excel-revenue": "/excel-vba-financial-systems.png",
    "excel-expenses": "/excel-vba-expense-dashboard.png",
    "excel-restaurant": "/excel-vba-restaurant-dashboard.png",
  };
  const projectImage = projectImages[currentProject.id] ?? "/hero-finance-dashboard.png";

  return (
    <NextIntlClientProvider locale={locale} messages={{}}>
      <main ref={rootRef} onMouseMove={moveGlow} className={light ? "site light" : "site"} dir={locale === "ar" ? "rtl" : "ltr"}>
        <div className="cursor-glow" />
        <div className="scroll-progress" aria-hidden="true"><i/></div>
        <div className="experience-rail" aria-hidden="true"><span>LIVE EXPERIENCE</span><i/><b>FSS / 26</b></div>
        <div className="ambient-signals" aria-hidden="true"><i/><i/><i/></div>
        <nav className="nav-shell" aria-label="Main navigation">
          <a className="brand" href="#top" aria-label="Financial Solutions Studio home"><span className="brand-mark"><BarChart3 size={19}/></span><span>Financial<br/>Solutions <b>Studio</b></span></a>
          <div className={menuOpen ? "nav-links open" : "nav-links"}>
            {nav.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{t(label)}</a>)}
          </div>
          <div className="nav-actions">
            <button className="icon-button" onClick={switchTheme} aria-label="Toggle theme">{light ? <Moon size={17}/> : <Sun size={17}/>}</button>
            <button className="lang-button" onClick={switchLanguage}><Globe2 size={15}/>{locale === "en" ? "العربية" : "EN"}</button>
            <a href="#contact" className="nav-cta">{locale === "en" ? "Start a project" : "ابدأ مشروعك"}<ArrowUpRight size={15}/></a>
            <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
          </div>
        </nav>

        <section className="hero section" id="top">
          <div className="hero-aurora" />
          <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }}>
            <div className="eyebrow"><span className="live-dot"/>{locale === "en" ? "SYSTEMS FOR THE NEXT BUSINESS ERA" : "أنظمة لعصر الأعمال القادم"}</div>
            <h1>{locale === "en" ? <>We engineer clarity<br/>into <em>complexity.</em></> : <>نحوّل التعقيد<br/>إلى <em>وضوح ذكي.</em></>}</h1>
            <p>{locale === "en" ? "Intelligent financial software, ERP and automation for ambitious organizations that refuse to operate in the dark." : "برمجيات مالية ذكية وأنظمة ERP وأتمتة للمؤسسات الطموحة التي ترفض العمل دون رؤية واضحة."}</p>
            <div className="hero-actions">
              <a href="#showroom" className="primary-button">{locale === "en" ? "Explore the showroom" : "استكشف المعرض"}<Arrow size={18}/></a>
              <a href="#contact" className="text-button"><CirclePlay size={20}/>{locale === "en" ? "Watch our approach" : "شاهد منهجيتنا"}</a>
            </div>
            <div className="hero-proof"><div className="avatar-stack"><span>AH</span><span>MK</span><span>SA</span></div><p><b>4.9 / 5</b><br/>{locale === "en" ? "from transformation leaders" : "من قادة التحول"}</p></div>
          </motion.div>

          <motion.div className="hero-product" initial={{ opacity: 0, scale: .94, x: 30 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: 1, delay: .15 }}>
            <div className="product-orbit orbit-one"><Sparkles size={18}/></div>
            <div className="product-orbit orbit-two"><Zap size={18}/></div>
            <div className="dashboard-frame professional-shot">
              <img src="/hero-finance-dashboard.png" alt="Professional executive finance dashboard with revenue, cash flow and automation analytics" />
            </div>
            <motion.div className="float-card float-revenue" animate={{ y: [0, -9, 0] }} transition={{ repeat: Infinity, duration: 4 }}><span>AI forecast</span><b>+$286K</b><small>opportunity detected</small></motion.div>
            <motion.div className="float-card float-alert" animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 5 }}><div className="alert-icon"><Check size={14}/></div><p><b>Reconciliation done</b><small>1,248 records matched</small></p></motion.div>
          </motion.div>
          <div className="scroll-cue"><MousePointer2 size={15}/><span>{locale === "en" ? "SCROLL TO EXPLORE" : "مرّر للاستكشاف"}</span></div>
        </section>

        <section className="trust-strip" aria-label="Technology partners"><p>{locale === "en" ? "ENGINEERED WITH THE WORLD'S BEST" : "مصمم بأفضل تقنيات العالم"}</p><div className="ticker"><div>{[...technologies, ...technologies].map((tech, i) => <span key={`${tech}-${i}`}>{tech}</span>)}</div></div></section>

        <section className="system-map-section">
          <div className="section system-map-inner">
            <motion.div className="system-map-copy" initial={{opacity:0,x:locale === "ar" ? 35 : -35}} whileInView={{opacity:1,x:0}} viewport={{once:true,amount:.35}} transition={{duration:.75,ease:[.22,1,.36,1]}}>
              <span className="eyebrow"><span className="live-dot"/>{locale === "en" ? "ONE CONNECTED OPERATING LAYER" : "منظومة تشغيل مترابطة"}</span>
              <h2>{locale === "en" ? <>Every signal.<br/><em>One clear decision.</em></> : <>كل إشارة.<br/><em>تصنع قرارًا واضحًا.</em></>}</h2>
              <p>{locale === "en" ? "Finance, inventory, reporting and automation move together—not as disconnected tools." : "المالية والمخزون والتقارير والأتمتة تتحرك معًا، وليست أدوات منفصلة."}</p>
              <div className="system-map-metrics"><span><b>4×</b>{locale === "en" ? "connected layers" : "طبقات مترابطة"}</span><span><b>24/7</b>{locale === "en" ? "live visibility" : "رؤية مستمرة"}</span><span><b>1</b>{locale === "en" ? "source of truth" : "مصدر موحد"}</span></div>
            </motion.div>
            <motion.div className="system-map" initial={{opacity:0,scale:.9}} whileInView={{opacity:1,scale:1}} viewport={{once:true,amount:.3}} transition={{duration:.9,ease:[.22,1,.36,1]}} aria-label={locale === "en" ? "Connected business system map" : "خريطة نظام أعمال مترابط"}>
              <div className="map-orbit orbit-a"/><div className="map-orbit orbit-b"/>
              <span className="map-link link-a"/><span className="map-link link-b"/><span className="map-link link-c"/><span className="map-link link-d"/>
              <div className="map-core"><span>FSS</span><b>{locale === "en" ? "Command" : "القيادة"}</b><i/></div>
              <div className="map-node node-finance"><Landmark size={21}/><b>{locale === "en" ? "Finance" : "المالية"}</b><small>+18.4%</small></div>
              <div className="map-node node-inventory"><Boxes size={21}/><b>{locale === "en" ? "Inventory" : "المخزون"}</b><small>98.2%</small></div>
              <div className="map-node node-reports"><ChartNoAxesCombined size={21}/><b>{locale === "en" ? "Reports" : "التقارير"}</b><small>LIVE</small></div>
              <div className="map-node node-automation"><Workflow size={21}/><b>{locale === "en" ? "Automation" : "الأتمتة"}</b><small>24/7</small></div>
              <div className="map-pulse p-one"/><div className="map-pulse p-two"/><div className="map-pulse p-three"/>
            </motion.div>
          </div>
        </section>

        <section className="section industries-section" id="industries">
          <SectionIntro number="01" kicker={locale === "en" ? "INDUSTRY INTELLIGENCE" : "ذكاء القطاعات"} title={locale === "en" ? <>Built for the realities<br/>of <em>your industry.</em></> : <>مصمم لواقع<br/><em>قطاعك.</em></>} text={locale === "en" ? "We bring deep financial thinking and purpose-built product design to industries where operational detail matters." : "نجمع بين الفكر المالي العميق وتصميم المنتجات المتخصص للقطاعات التي تصنع فيها التفاصيل فرقاً."}/>
          <div className="industry-explorer">
            <div className="industry-list">{industries.map((item, i) => { const Icon = iconMap[item.icon as keyof typeof iconMap]; return <button key={item.label} className={industry === i ? "industry-tab active" : "industry-tab"} onClick={() => setIndustry(i)}><span>{item.label}</span><Icon size={23}/><b>{t(item.name)}</b><Arrow size={18}/></button>})}</div>
            <AnimatePresence mode="wait"><motion.div className="industry-detail" key={industry} initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}}>
              <div className="industry-visual"><div className="visual-grid"/><div className="radar-ring r1"/><div className="radar-ring r2"/><div className="radar-core">{(() => { const Icon = iconMap[currentIndustry.icon as keyof typeof iconMap]; return <Icon size={34}/>; })()}</div><div className="data-pill p1">Live inventory <b>98.2%</b></div><div className="data-pill p2">Automation <b>24/7</b></div></div>
              <h3>{t(currentIndustry.name)}</h3><div className="problem-solution"><div><small>{locale === "en" ? "THE FRICTION" : "التحدي"}</small><p>{t(currentIndustry.problem)}</p></div><div><small>{locale === "en" ? "THE SYSTEM" : "النظام"}</small><p>{t(currentIndustry.solution)}</p></div></div>
              <div className="industry-result"><strong>{currentIndustry.kpi}</strong><span>{t(currentIndustry.metric)}</span><a href="#contact">{locale === "en" ? "See the blueprint" : "شاهد المخطط"}<ArrowUpRight size={15}/></a></div>
            </motion.div></AnimatePresence>
          </div>
        </section>

        <section className="showroom-section" id="showroom">
          <div className="section showroom-inner">
            <SectionIntro number="02" kicker={locale === "en" ? "INTERACTIVE SHOWROOM" : "المعرض التفاعلي"} title={locale === "en" ? <>Software you can<br/><em>almost touch.</em></> : <>برمجيات يمكنك<br/><em>أن تلمسها.</em></>} text={locale === "en" ? "Explore selected systems as products—not screenshots. Every interface is designed around the decision it needs to unlock." : "استكشف أنظمتنا كمنتجات لا كلقطات شاشة. كل واجهة مصممة حول القرار الذي يجب أن تمكّنه."}/>
            <div className="project-selector">{projects.map((item, i)=><button key={item.id} className={project === i ? "active" : ""} onClick={()=>setProject(i)}><span>0{i+1}</span>{t(item.title)}</button>)}</div>
            <AnimatePresence mode="wait"><motion.div key={currentProject.id} className="project-stage" initial={{opacity:0,scale:.98}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:.98}}>
              <div className="project-copy"><span className="eyebrow">{currentProject.eyebrow}</span><h3>{t(currentProject.title)}</h3><p>{t(currentProject.desc)}</p><div className="project-facts"><div><small>{locale === "en" ? "DELIVERY" : "التنفيذ"}</small><b>{t(currentProject.duration)}</b></div><div><small>{locale === "en" ? "TECHNOLOGY" : "التقنية"}</small><b>{currentProject.stack.join(" · ")}</b></div></div><a href="#contact" className="primary-button">{locale === "en" ? "View case study" : "عرض دراسة الحالة"}<Arrow size={17}/></a></div>
              <div className="device-wrap project-visual-shell" style={{"--project-accent":currentProject.accent} as React.CSSProperties}><div className={`project-visual-card ${currentProject.id === "atlas" ? "atlas-visual-card" : ""}`}><div className="project-visual-label"><i/><span>{currentProject.eyebrow}</span></div><div className={`project-dashboard professional-project ${currentProject.id === "atlas" ? "atlas-project" : ""}`}>{currentProject.id === "atlas" ? <div className="atlas-collage"><img className="atlas-raw-shot atlas-dashboard-shot" src={projectImage} alt={`${t(currentProject.title)} dashboard`} /><img className="atlas-raw-shot atlas-login-shot" src="/inventory-system-login.png" alt={locale === "ar" ? "واجهة تسجيل الدخول لنظام إدارة المخزون" : "Inventory management system login"}/></div> : <img src={projectImage} alt={`${t(currentProject.title)} enterprise dashboard`} />}</div></div></div>
            </motion.div></AnimatePresence>
            <div className="project-controls"><button onClick={()=>setProject((project-1+projects.length)%projects.length)} aria-label="Previous project"><ArrowLeft/></button><span>{String(project+1).padStart(2,"0")} <i/> {String(projects.length).padStart(2,"0")}</span><button onClick={()=>setProject((project+1)%projects.length)} aria-label="Next project"><ArrowRight/></button></div>
          </div>
        </section>

        <section className="excel-vba-section" id="excel-vba">
          <div className="section excel-vba-inner">
            <SectionIntro number="03" kicker={locale === "en" ? "PROGRAMMED EXCEL SOLUTIONS" : "حلول EXCEL المبرمجة"} title={locale === "en" ? <>Excel sheets built<br/><em>like real systems.</em></> : <>شيتات Excel تعمل<br/><em>كأنظمة متكاملة.</em></>} text={locale === "en" ? "Financial and accounting workbooks powered by VBA automation, smart controls and decision-ready dashboards." : "شيتات مالية ومحاسبية مدعومة بأتمتة VBA وواجهات تحكم ذكية وتقارير جاهزة لاتخاذ القرار."}/>
            <div className="excel-vba-feature">
              <img src="/excel-vba-financial-systems.png" alt={locale === "ar" ? "أنظمة مالية ومحاسبية احترافية باستخدام Excel VBA" : "Professional financial and accounting systems built with Excel VBA"}/>
              <div className="excel-vba-stamp"><b>Excel VBA</b><span>{locale === "en" ? "Automated · Accurate · Secure" : "أتمتة · دقة · حماية"}</span></div>
            </div>
            <div className="excel-vba-gallery">
              {[
                {image:"/excel-vba-financial-systems.png", title:locale === "en" ? "Financial Command Center" : "مركز القيادة المالية", text:locale === "en" ? "Revenue, expenses and profitability in one automated workbook." : "الإيرادات والمصروفات والربحية داخل ملف مؤتمت واحد."},
                {image:"/excel-vba-expense-dashboard.png", title:locale === "en" ? "Expense Control System" : "نظام مراقبة المصروفات", text:locale === "en" ? "Budget controls, variance alerts and instant management reports." : "رقابة الميزانية وتنبيهات الانحراف وتقارير الإدارة الفورية."},
                {image:"/excel-vba-restaurant-dashboard.png", title:locale === "en" ? "Restaurant Finance System" : "النظام المالي للمطاعم", text:locale === "en" ? "Daily sales, food cost, branches and inventory waste." : "المبيعات اليومية وتكلفة الطعام والفروع وهدر المخزون."},
              ].map((item)=><article className="excel-vba-card" key={item.image}><div className="excel-vba-card-image"><img src={item.image} alt={item.title}/><span>VBA</span></div><h3>{item.title}</h3><p>{item.text}</p><div><span><Check size={13}/>{locale === "en" ? "Automated" : "مؤتمت"}</span><span><Check size={13}/>{locale === "en" ? "Custom built" : "مصمم حسب الطلب"}</span></div></article>)}
            </div>
          </div>
        </section>

        <section className="section compare-section" id="impact">
          <SectionIntro number="04" kicker={locale === "en" ? "THE TRANSFORMATION" : "التحول"} title={locale === "en" ? <>From operational noise<br/>to <em>command.</em></> : <>من ضوضاء التشغيل<br/>إلى <em>التحكم.</em></>} text={locale === "en" ? "Move the divider to experience the difference between disconnected work and an intelligent operating system." : "حرّك الفاصل لترى الفرق بين العمل المشتت ونظام تشغيل ذكي."}/>
          <div className="comparison" style={{"--compare":`${compare}%`} as React.CSSProperties}>
            <div className="before-panel"><div className="compare-label">{locale === "en" ? "BEFORE · MANUAL OPERATIONS" : "قبل · عمليات يدوية"}</div><div className="paper-stack"><div className="sheet s1"><b>Q4_REVISED_final.xlsx</b><span/><span/><span/><span/></div><div className="sheet s2"><b>MONTHLY REPORT</b><span/><span/><span/></div><div className="sticky">Missing invoice?<small>Ask Ahmed</small></div></div><div className="before-stats"><span>17 spreadsheets</span><span>6-day close</span><span>Unknown margin</span></div></div>
            <div className="after-panel"><div className="compare-label">{locale === "en" ? "AFTER · INTELLIGENT SYSTEM" : "بعد · نظام ذكي"}</div><div className="after-ui"><div className="after-head"><span>Unified performance</span><b>LIVE</b></div><strong>$8.42M</strong><small>Net operating revenue</small><div className="after-line">{[44,51,48,63,59,72,68,84,78,92].map((h,i)=><i key={i} style={{height:`${h}%`}}/>)}</div><div className="after-kpis"><span><b>+18.4%</b>Margin</span><span><b>2.1 hrs</b>Close</span><span><b>100%</b>Visible</span></div></div></div>
            <input aria-label="Compare before and after" type="range" min="12" max="88" value={compare} onChange={(e)=>setCompare(Number(e.target.value))}/><div className="compare-handle"><ArrowLeft size={15}/><ArrowRight size={15}/></div>
          </div>
        </section>

        <section className="section services-section" id="solutions">
          <SectionIntro number="05" kicker={locale === "en" ? "CAPABILITIES" : "القدرات"} title={locale === "en" ? <>One studio.<br/><em>An entire system.</em></> : <>استوديو واحد.<br/><em>نظام متكامل.</em></>} text={locale === "en" ? "Strategy, product thinking and engineering under one roof—designed to compound business value." : "استراتيجية وفكر منتج وهندسة تحت سقف واحد، مصممة لمضاعفة قيمة الأعمال."}/>
          <div className="service-grid">{services.map((service,i)=>{const Icon=iconMap[service.icon as keyof typeof iconMap]; return <motion.article whileHover={{y:-6}} key={i} className={`service-card ${service.size}`}><div className="service-icon"><Icon/></div><span>0{i+1}</span><h3>{t(service.title)}</h3><p>{t(service.text)}</p><a href="#contact" aria-label={`Learn about ${t(service.title)}`}><ArrowUpRight/></a>{service.size === "large" && <div className="mini-flow"><i/><b/><i/><b/><i/></div>}</motion.article>})}</div>
        </section>

        <section className="technology-section"><div className="section tech-inner"><span className="eyebrow">{locale === "en" ? "A MODERN, RESILIENT STACK" : "منظومة تقنية حديثة وموثوقة"}</span><h2>{locale === "en" ? "Built on tools that scale." : "مبني بأدوات تنمو معك."}</h2><div className="tech-wall">{technologies.map((tech,i)=><div key={tech}><span>{String(i+1).padStart(2,"0")}</span><b>{tech}</b></div>)}</div></div></section>

        <section className="section stats-section">{stats.map(([number,label])=><div key={number}><strong>{number}</strong><span>{t(label)}</span></div>)}</section>

        <section className="section case-section"><div className="case-feature"><div className="case-copy"><span className="eyebrow">{locale === "en" ? "FEATURED IMPACT STORY" : "قصة أثر مميزة"}</span><h2>{locale === "en" ? <>The month-end close<br/>that became <em>an hour.</em></> : <>إقفال نهاية الشهر<br/>أصبح <em>ساعة واحدة.</em></>}</h2><p>{locale === "en" ? "A multi-entity distribution group replaced fragile spreadsheets with a governed financial intelligence platform." : "استبدلت مجموعة توزيع متعددة الكيانات جداول البيانات الهشة بمنصة ذكاء مالي محكومة."}</p><a href="#contact" className="text-button">{locale === "en" ? "Read the transformation" : "اقرأ قصة التحول"}<Arrow size={18}/></a></div><div className="impact-metrics"><div><small>{locale === "en" ? "CLOSE CYCLE" : "دورة الإقفال"}</small><b>6 days <ArrowRight/> 1 hour</b></div><div><small>{locale === "en" ? "ANNUAL TIME SAVED" : "الوقت الموفر سنوياً"}</small><b>4,800 hrs</b></div><div><small>{locale === "en" ? "REPORTING ACCURACY" : "دقة التقارير"}</small><b>99.7%</b></div></div></div></section>

        <section className="section process-section" id="process"><SectionIntro number="06" kicker={locale === "en" ? "HOW WE WORK" : "كيف نعمل"} title={locale === "en" ? <>Rigorous by design.<br/><em>Human in practice.</em></> : <>دقة في التصميم.<br/><em>بساطة في التطبيق.</em></>} text={locale === "en" ? "A transparent delivery system built to reduce risk, reveal value early and create lasting adoption." : "منهج تنفيذ شفاف يقلل المخاطر ويكشف القيمة مبكراً ويضمن تبنياً مستداماً."}/><div className="process-line">{process.map((step,i)=><div key={i}><span>0{i+1}</span><i/><b>{t(step)}</b></div>)}</div></section>

        <section className="section testimonial-section"><div className="testimonial-heading"><span className="eyebrow">{locale === "en" ? "TRUSTED TO TRANSFORM" : "ثقة تقود التحول"}</span><h2>{locale === "en" ? "What clarity feels like." : "هكذا يبدو الوضوح."}</h2></div><div className="testimonial-grid">{testimonials.map((item,i)=><blockquote key={i}><div className="quote-mark">“</div><p>{t(item.quote)}</p><footer><span>{t(item.name)}</span><small>{t(item.role)}</small></footer></blockquote>)}</div></section>

        <section className="section journal-section"><div className="journal-head"><div><span className="eyebrow">{locale === "en" ? "FIELD NOTES" : "ملاحظات ميدانية"}</span><h2>{locale === "en" ? "Ideas for operators." : "أفكار لصنّاع القرار."}</h2></div><a href="#">{locale === "en" ? "View all insights" : "كل المقالات"}<Arrow size={16}/></a></div><div className="article-list">{articles.map((article,i)=><a href="#contact" key={i}><span>{article.tag} · {t(article.time)}</span><h3>{t(article.title)}</h3><ArrowUpRight/></a>)}</div></section>

        <section className="contact-section" id="contact"><div className="contact-orb"/><div className="section contact-inner"><span className="eyebrow">{locale === "en" ? "YOUR NEXT SYSTEM STARTS HERE" : "نظامك القادم يبدأ هنا"}</span><h2>{locale === "en" ? <>Let’s build what your<br/>business <em>deserves.</em></> : <>لنبنِ ما تستحقه<br/><em>أعمالك.</em></>}</h2><p>{locale === "en" ? "Tell us where complexity is slowing you down. We’ll show you what a better operating model could look like." : "أخبرنا أين يبطئك التعقيد، وسنريك كيف يبدو نموذج التشغيل الأفضل."}</p><div className="contact-actions"><a className="primary-button bright" href="mailto:hello@financialsolutions.studio">{locale === "en" ? "Book a private consultation" : "احجز استشارة خاصة"}<Arrow size={18}/></a><a className="text-button" href="mailto:hello@financialsolutions.studio">hello@financialsolutions.studio</a></div></div></section>

        <footer className="footer"><div className="footer-main"><div className="brand footer-brand"><span className="brand-mark"><BarChart3 size={19}/></span><span>Financial<br/>Solutions <b>Studio</b></span></div><p>{locale === "en" ? "Building intelligent financial systems for ambitious businesses." : "نبني أنظمة مالية ذكية للأعمال الطموحة."}</p><div className="footer-links">{nav.slice(0,4).map(([id,label])=><a href={`#${id}`} key={id}>{t(label)}</a>)}</div></div><div className="footer-bottom"><span>© 2026 Financial Solutions Studio</span><span>Cairo · Remote worldwide</span><div><a href="#">LinkedIn</a><a href="#">WhatsApp</a></div></div></footer>
      </main>
    </NextIntlClientProvider>
  );
}

function SectionIntro({number,kicker,title,text}:{number:string;kicker:string;title:React.ReactNode;text:string}) {
  return <motion.div className="section-intro" initial={{opacity:0,y:38}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.25}} transition={{duration:.75,ease:[.22,1,.36,1]}}><motion.div className="section-index" initial={{opacity:0,x:-18}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{delay:.12,duration:.55}}><span>{number}</span><i/></motion.div><div><span className="eyebrow">{kicker}</span><h2>{title}</h2></div><motion.p initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:.18,duration:.55}}>{text}</motion.p></motion.div>;
}
