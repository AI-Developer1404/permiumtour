/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Globe, 
  Menu,
  X,
  MapPin,
  Clock,
  Users,
  ChevronRight,
  ArrowRight,
  ShieldCheck,
  Zap,
  Coffee,
  Star,
  Instagram,
  Facebook,
  Twitter,
  Check
} from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform, useMotionValueEvent } from 'motion/react';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { TourModal } from './components/TourModal';
import { TourSelectionModal } from './components/TourSelectionModal';
import { TOURS, TourData } from './data/tours';
import { BrowserRouter as Router, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { ToursPage } from './pages/ToursPage';
import { AboutUsPage } from './pages/AboutUsPage';

const Navbar = ({ onOpenSelection }: { onOpenSelection: () => void }) => {
  const { lang, setLang, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const languages = ['NL', 'EN', 'ES', 'FR', 'DE'];

  return (
    <nav className={`fixed z-50 transition-all duration-500 ${isScrolled ? 'top-3 left-4 right-4 py-3 navbar-glass rounded-2xl shadow-lg' : 'top-0 left-0 right-0 py-6 bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 cursor-pointer">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center shadow-md">
            <span className="text-white font-display font-medium text-xl">P</span>
          </div>
          <span className={`font-display font-bold text-xl tracking-tight ${isScrolled ? 'text-text-main' : 'text-white'}`}>
            PREMIUM <span className="font-medium italic">TOURS</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {['home', 'tours', 'aboutUs'].map((item) => (
            <Link 
              key={item} 
              to={item === 'home' ? '/' : item === 'tours' ? '/tours' : '/about'}
              className={`text-sm font-medium transition-colors hover:text-primary ${isScrolled ? 'text-slate-600' : 'text-white/90'}`}
            >
              {t(`global.nav.${item}`)}
            </Link>
          ))}
          
          <div className="relative group">
            <button className={`flex items-center gap-1 text-sm font-medium cursor-pointer ${isScrolled ? 'text-text-main' : 'text-white'}`}>
              <Globe className="w-4 h-4" />
              {lang}
            </button>
            <div className="absolute top-full right-0 mt-2 w-20 bg-white rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 overflow-hidden border border-slate-100">
              {languages.map((l) => (
                <button 
                  key={l}
                  onClick={() => setLang(l)}
                  className={`w-full px-4 py-2 text-xs text-left transition-colors cursor-pointer ${lang === l ? 'bg-bg text-primary font-bold' : 'hover:bg-slate-50 text-slate-600'}`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          <button 
            onClick={onOpenSelection}
            className={`px-8 py-3 rounded-full text-sm font-bold transition-all duration-500 shadow-lg cursor-pointer transform hover:scale-105 ${isScrolled ? 'btn-primary' : 'bg-white text-surface-dark hover:bg-slate-100'}`}
          >
            {t('global.nav.book_now')}
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden cursor-pointer flex items-center"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className={isScrolled ? 'text-text-main' : 'text-white'} /> : <Menu className={isScrolled ? 'text-text-main' : 'text-white'} />}
        </button>
      </div>
      
      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-4 right-4 mt-2 glass-panel rounded-3xl border border-white/80 p-8 flex flex-col gap-6 md:hidden shadow-2xl"
          >
            {['home', 'tours', 'aboutUs'].map((item) => (
              <Link 
                key={item} 
                to={item === 'home' ? '/' : item === 'tours' ? '/tours' : '/about'}
                className="text-2xl font-display font-medium text-text-main hover:text-primary transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t(`global.nav.${item}`)}
              </Link>
            ))}
            <div className="flex gap-6 pt-6 border-t border-slate-100">
              {languages.map((l) => (
                <button 
                  key={l}
                  onClick={() => { setLang(l); setIsMobileMenuOpen(false); }}
                  className={`text-sm font-bold cursor-pointer ${lang === l ? 'text-primary' : 'text-slate-400'}`}
                >
                  {l}
                </button>
              ))}
            </div>
            <button 
              onClick={() => { onOpenSelection(); setIsMobileMenuOpen(false); }}
              className="btn-primary w-full py-4 rounded-2xl font-bold mt-2"
            >
              {t('global.nav.book_now')}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// ── Reusable Marquee ───────────────────────────────────────────────
const MARQUEE_ITEMS = [
  'AMSTERDAM', 'ZAANSE SCHANS', 'EDAM', 'VOLENDAM',
  'MUIDERSLOT', 'KASTEEL DE HAAR', 'KEUKENHOF', 'PREMIUM TOURS',
];

const Marquee = ({ dark = false, slow = false }: { dark?: boolean; slow?: boolean }) => (
  <div className={`overflow-hidden w-full ${ dark ? 'bg-transparent border-y border-white/8' : 'border-y border-slate-200/60 bg-white/30' } py-4 relative`}>
    <div className={`flex gap-16 whitespace-nowrap ${ slow ? 'animate-marquee-slow' : 'animate-marquee' } w-max`}>
      {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
        <span key={i} className={`text-xs font-bold tracking-[0.3em] uppercase ${ dark ? 'text-white/30' : 'text-slate-400' } flex items-center gap-16`}>
          {item}
          <span className={`inline-block w-1 h-1 rounded-full ${ dark ? 'bg-gold/40' : 'bg-gold/60' } mx-[-2rem]`} />
        </span>
      ))}
    </div>
  </div>
);

// ── Stats Bar ──────────────────────────────────────────────────────
const STATS = [
  { label: 'Happy Guests', value: 1200, suffix: '+' },
  { label: 'Average Rating', value: 4.9, suffix: '★', decimals: 1 },
  { label: 'Unique Routes', value: 3, suffix: '' },
  { label: 'Max Group Size', value: 16, suffix: '' },
];

const StatCounter = ({ value, suffix, decimals = 0 }: { value: number; suffix: string; decimals?: number }) => {
  const [display, setDisplay] = React.useState(0);
  const ref = React.useRef<HTMLDivElement>(null);
  const started = React.useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const duration = 1800;
        const steps = 60;
        let step = 0;
        const timer = setInterval(() => {
          step++;
          const progress = step / steps;
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(parseFloat((value * eased).toFixed(decimals)));
          if (step >= steps) clearInterval(timer);
        }, duration / steps);
      }
    }, { threshold: 0.4 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [value, decimals]);

  return (
    <div ref={ref} className="text-5xl md:text-6xl font-display font-bold text-white tracking-tight">
      {decimals > 0 ? display.toFixed(decimals) : Math.round(display)}{suffix}
    </div>
  );
};

const StatsBar = () => (
  <section className="relative bg-surface-dark py-20 overflow-hidden">
    <div className="absolute inset-0 bg-aurora-dark opacity-40 pointer-events-none" />
    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-4">
        {STATS.map((stat, i) => (
          <div key={i} className="text-center flex flex-col items-center gap-3">
            <StatCounter value={stat.value} suffix={stat.suffix} decimals={stat.decimals} />
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-white/40">{stat.label}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ── Hero ───────────────────────────────────────────────────────────
const Hero = ({ onOpenSelection }: { onOpenSelection: () => void }) => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const words1 = (t('pages.home.hero_title_1') as string).split(' ');
  const words2 = (t('pages.home.hero_title_2') as string).split(' ');

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08, delayChildren: 0.3 } },
  };
  const wordVariants = {
    hidden: { opacity: 0, y: 60, filter: 'blur(12px)' },
    visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <>
      <section className="relative min-h-[100vh] flex flex-col justify-center overflow-hidden bg-aurora-dark">
        {/* Cinematic photo overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?auto=format&fit=crop&q=80&w=2400"
            alt="Amsterdam Canal"
            className="w-full h-full object-cover opacity-30"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-surface-dark/80 via-transparent to-surface-dark/60" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-32 pb-20">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-12"
          >
            <span className="inline-flex items-center gap-2.5 px-6 py-2 rounded-full glass-dark text-white/80 text-[10px] font-bold tracking-[0.4em] uppercase border border-white/10">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              {t('pages.home.hero_badge')}
            </span>
          </motion.div>

          {/* Oversized editorial headline */}
          <motion.h1
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-editorial font-display font-medium text-white leading-[0.9] mb-12 overflow-hidden"
          >
            <span className="block mb-2">
              {words1.map((w, i) => (
                <motion.span key={i} variants={wordVariants} className="inline-block mr-[0.25em]">{w}</motion.span>
              ))}
            </span>
            <span className="block italic text-primary/80">
              {words2.map((w, i) => (
                <motion.span key={i} variants={wordVariants} className="inline-block mr-[0.25em]">{w}</motion.span>
              ))}
            </span>
          </motion.h1>

          <motion.span
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'left' }}
            className="rule-gold mb-12 block opacity-40"
          />

          {/* Desc + CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.0 }}
            className="flex flex-col lg:flex-row items-start lg:items-center gap-12"
          >
            <p className="text-lg md:text-xl text-white/40 font-light leading-relaxed max-w-xl">
              {t('pages.home.hero_desc')}
            </p>
            <div className="flex flex-col sm:flex-row gap-5 shrink-0">
              <button 
                onClick={onOpenSelection}
                className="btn-primary px-10 py-5 rounded-full font-bold flex items-center justify-center gap-3 group cursor-pointer text-lg shadow-2xl"
              >
                {t('pages.home.hero_btn_explore')}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
              <button 
                onClick={() => navigate('/about#contact')}
                className="px-10 py-5 bg-white/5 backdrop-blur-xl border border-white/10 text-white font-bold rounded-full hover:bg-white/10 transition-all duration-300 cursor-pointer text-lg"
              >
                {t('pages.home.hero_btn_custom')}
              </button>
            </div>
          </motion.div>
        </div>

        {/* Bottom marquee */}
        <div className="relative z-10 mt-auto">
          <Marquee dark slow />
        </div>
      </section>

      <StatsBar />
    </>
  );
};


const ValueProp = () => {
  const { t } = useLanguage();
  const props = [
    {
      icon: <Users className="w-6 h-6" />,
      title: t('pages.home.value_1_title'),
      desc: t('pages.home.value_1_desc')
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: t('pages.home.value_2_title'),
      desc: t('pages.home.value_2_desc')
    },
    {
      icon: <Check className="w-6 h-6" />,
      title: t('pages.home.value_3_title'),
      desc: t('pages.home.value_3_desc')
    }
  ];

  return (
    <section id="why_us" className="py-32 relative bg-aurora grain-overlay">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="inline-block text-[11px] font-bold text-primary tracking-[0.4em] uppercase mb-6">{t('pages.home.values_subtitle')}</span>
          <h2 className="text-4xl md:text-6xl font-display font-medium text-text-main mb-8 leading-tight">{t('pages.home.values_title')}</h2>
          <p className="text-lg md:text-xl text-slate-500 font-light leading-relaxed">{t('pages.home.values_desc')}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {props.map((prop, idx) => (
            <div 
              key={idx}
              className="card-glass p-10 md:p-12 rounded-[3.5rem] group cursor-default h-full border-white/80"
            >
              <div className="w-16 h-16 rounded-[2rem] bg-white flex items-center justify-center mb-8 text-primary shadow-lg group-hover:bg-primary group-hover:text-white transition-all duration-500">
                {prop.icon}
              </div>
              <h3 className="text-2xl font-display font-medium text-text-main mb-6 leading-tight">{prop.title}</h3>
              <p className="text-slate-500 text-lg leading-relaxed font-light">{prop.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ToursSlide = ({ onOpenSelection, onSelectIndividual }: { onOpenSelection: () => void, onSelectIndividual: (tour: TourData) => void }) => {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    let newIndex = Math.floor(latest * TOURS.length);
    if (newIndex >= TOURS.length) newIndex = TOURS.length - 1;
    if (newIndex !== activeIndex) {
      setActiveIndex(newIndex);
    }
  });

  const activeTour = TOURS[activeIndex];
  const tourKey = `tours.${activeTour.id}`;

  const handleCardClick = (idx: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const sectionStart = rect.top + scrollTop;
    const targetPercentage = (idx / TOURS.length) + 0.05; 
    const targetScroll = sectionStart + (rect.height * targetPercentage);
    
    window.scrollTo({
      top: targetScroll,
      behavior: 'smooth'
    });
  };

  return (
    <section 
      id="tours" 
      ref={containerRef}
      className="relative w-full h-[300vh] bg-surface-dark"
    >
      <div className="sticky top-0 h-screen w-full flex items-center overflow-hidden">
        {/* Background Cinematic Image */}
        <AnimatePresence mode="wait">
          <motion.img
            key={activeIndex}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.6, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            src={activeTour.gallery[0]}
            className="absolute inset-0 w-full h-full object-cover"
            alt="Background"
          />
        </AnimatePresence>
        
        <div className="absolute inset-x-0 bottom-0 h-[60vh] bg-gradient-to-t from-surface-dark via-surface-dark/40 to-transparent z-0" />
        <div className="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-surface-dark/70 to-transparent z-0 pointer-events-none" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 h-full flex flex-col justify-end pb-16 md:pb-24">

          {/* Top Centered Floating Title */}
          <div className="absolute top-36 left-0 right-0 text-center px-6">
            <motion.div 
              key={`badge-${activeIndex}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block px-6 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl text-primary text-[10px] uppercase tracking-[0.4em] font-black mb-8 shadow-2xl"
            >
              Featured Journey
            </motion.div>
            <motion.h2 
              key={`title-${activeIndex}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl md:text-7xl lg:text-8xl font-display font-medium text-white leading-[0.9] max-w-5xl mx-auto drop-shadow-2xl"
            >
              {t(tourKey + '.title')}
            </motion.h2>
          </div>

          <div className="flex flex-col lg:flex-row justify-between items-end gap-12 lg:gap-16">
            <div className="w-full lg:w-2/5">
              <motion.div
                key={`desc-${activeIndex}`}
                initial={{ opacity: 0, x: -25 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="max-w-md"
              >
                <div className="flex items-center gap-5 mb-8">
                  <div className="flex -space-x-3">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-surface-dark overflow-hidden">
                        <img src={`https://i.pravatar.cc/100?img=${i + 20}`} alt="" className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                  <span className="text-[10px] font-bold text-white/50 uppercase tracking-widest">Selected by 200+ guests this month</span>
                </div>

                <p className="text-white/60 font-light text-lg leading-relaxed mb-10 line-clamp-3">
                  {t(tourKey + '.description')}
                </p>

                <div className="flex flex-wrap items-center gap-6">
                  <button 
                    onClick={() => onSelectIndividual(activeTour)}
                    className="btn-primary px-10 py-4 rounded-full font-bold flex items-center justify-center gap-4 text-lg"
                  >
                    Select this Spot
                    <ArrowRight className="w-5 h-5" />
                  </button>
                  <p className="text-white font-display text-2xl">
                    <span className="text-white/30 text-xs font-sans uppercase tracking-widest block mb-0.5">Starting From</span>
                    €{activeTour.priceBase.toFixed(2).replace('.', ',')}
                  </p>
                </div>
              </motion.div>

              {/* Pagination */}
              <div className="mt-16 flex items-center gap-6">
                <span className="text-4xl font-display font-medium text-white leading-none">0{activeIndex + 1}</span>
                <span className="text-white/20 text-xl">/0{TOURS.length}</span>
                <div className="flex-grow h-[2px] bg-white/10 relative overflow-hidden rounded-full">
                  <motion.div 
                    className="absolute top-0 left-0 bottom-0 bg-primary shadow-[0_0_15px_rgba(14,165,233,0.5)]"
                    initial={{ width: '0%' }}
                    animate={{ width: `${((activeIndex + 1) / TOURS.length) * 100}%` }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </div>
            </div>

            <div className="w-full lg:w-3/5 flex items-end justify-start lg:justify-end gap-5 overflow-x-auto pb-6 hide-scrollbar">
              {TOURS.map((tour, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div 
                    key={tour.id}
                    onClick={() => handleCardClick(idx)}
                    className={`
                      relative rounded-[2.5rem] overflow-hidden shadow-2xl cursor-pointer transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] flex-shrink-0
                      ${isActive ? 'w-72 md:w-96 h-[28rem] border border-white/20 ring-4 ring-white/5' : 'w-24 md:w-36 h-72 opacity-40 hover:opacity-100 mt-auto scale-95'}
                    `}
                  >
                    <img 
                      src={tour.gallery[1] || tour.gallery[0]} 
                      alt="" 
                      className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface-dark/80 via-transparent to-transparent opacity-80" />
                    <div className={`absolute inset-x-0 bottom-0 p-8 transition-all duration-700 ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                      <p className="text-white font-display text-xl mb-1">{t(`tours.${tour.id}.title`)}</p>
                      <p className="text-white/50 text-[10px] font-bold uppercase tracking-widest">{t(`tours.${tour.id}.duration_val`)}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        
        <style>{`
          .hide-scrollbar::-webkit-scrollbar { display: none; }
          .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        `}</style>
      </div>
    </section>
  );
};

const MapSection = () => {
  const { t } = useLanguage();
  return (
    <section id="routes" className="py-32 relative bg-white overflow-hidden grain-overlay border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative z-10">
            <span className="text-[11px] font-bold text-primary tracking-[0.4em] uppercase block mb-6">{t('pages.home.map_subtitle')}</span>
            <h2 className="text-4xl md:text-6xl font-display font-medium text-text-main mb-10 leading-tight">
              {t('pages.home.map_title_1')} <br />
              <span className="italic text-primary">{t('pages.home.map_title_2')}</span>
            </h2>
            
            <div className="space-y-8">
              {[
                { step: "01", title: t('pages.home.map_step_1_title'), desc: t('pages.home.map_step_1_desc') },
                { step: "02", title: t('pages.home.map_step_2_title'), desc: t('pages.home.map_step_2_desc') },
                { step: "03", title: t('pages.home.map_step_3_title'), desc: t('pages.home.map_step_3_desc') }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-8 group">
                  <span className="font-display text-3xl text-primary/30 group-hover:text-primary transition-colors duration-500 leading-none">{item.step}</span>
                  <div>
                    <h4 className="font-display text-xl text-text-main mb-2 group-hover:text-primary transition-colors">{item.title}</h4>
                    <p className="text-slate-500 font-light leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10">
            <div className="aspect-square rounded-[4rem] shadow-2xl relative overflow-hidden group border-8 border-white">
              <iframe 
                width="100%" 
                height="100%" 
                frameBorder="0" 
                style={{ border: 0 }}
                src="https://maps.google.com/maps?saddr=Amsterdam+Centraal&daddr=Zaanse+Schans&output=embed"
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Route Preview"
                className="grayscale contrast-125 group-hover:grayscale-0 transition-all duration-1000"
              ></iframe>
              <div className="absolute bottom-8 left-8 right-8 glass-panel-light p-8 rounded-3xl shadow-2xl border border-white backdrop-blur-3xl">
                <p className="text-[10px] font-bold text-primary mb-2 uppercase tracking-[0.3em]">{t('pages.home.map_widget_placeholder')}</p>
                <p className="text-xl font-display font-medium text-text-main">Amsterdam → Zaanse Schans</p>
                <p className="text-xs text-slate-400 mt-1 font-light">Interactive preview of our most popular route.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const SocialProof = () => {
  const { t } = useLanguage();
  return (
    <section id="reviews" className="py-32 relative bg-aurora overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-24">
          <span className="text-[11px] font-bold text-primary tracking-[0.4em] uppercase block mb-6">{t('pages.home.reviews_subtitle')}</span>
          <h2 className="text-4xl md:text-6xl font-display font-medium text-text-main leading-tight italic">
            {t('pages.home.reviews_title_1')}
            <span className="text-primary not-italic">{t('pages.home.reviews_title_2')}</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 mb-32">
          {[
            {
              name: "Sarah Jenkins",
              role: t('pages.home.review_1_role'),
              text: t('pages.home.review_1_text'),
              rating: 5
            },
            {
              name: "Marcello Rossi",
              role: t('pages.home.review_2_role'),
              text: t('pages.home.review_2_text'),
              rating: 5
            }
          ].map((item, idx) => (
            <div key={idx} className="p-12 md:p-16 rounded-[3.5rem] glass-panel border-white/80 relative hover:shadow-2xl transition-all duration-700 group">
              <div className="flex gap-1.5 mb-8">
                {[...Array(item.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-[#CA8A04] text-[#CA8A04]" />)}
              </div>
              <p className="text-2xl font-light leading-relaxed mb-12 text-slate-600 font-display">"{item.text}"</p>
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center text-white font-display font-bold text-2xl shadow-lg">
                  {item.name.charAt(0)}
                </div>
                <div>
                  <p className="font-display text-xl text-text-main">{item.name}</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.4em] text-slate-400 mb-12">{t('pages.home.social_prompt')}</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="aspect-square rounded-[2rem] bg-white overflow-hidden group relative cursor-pointer shadow-md hover:shadow-xl transition-all duration-500">
                <img 
                  src={`https://picsum.photos/seed/travel${i+5}/600/600`} 
                  alt="" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-primary/20 backdrop-blur-[2px]">
                  <Instagram className="w-8 h-8 text-white" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const FinalCTA = ({ onOpenSelection }: { onOpenSelection: () => void }) => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  return (
    <section className="py-32 relative bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative rounded-[4rem] overflow-hidden p-12 md:p-24 text-center shadow-2xl border border-slate-100">
          {/* Sky Aurora subtle background */}
          <div className="absolute inset-0 bg-aurora opacity-40" />
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <span className="inline-block px-5 py-2 rounded-full border border-primary/20 text-[10px] font-bold tracking-[0.4em] uppercase text-primary mb-10">Start Your Story</span>
            <h2 className="text-5xl md:text-7xl font-display font-medium text-text-main mb-10 leading-[0.9]">
              {t('pages.home.cta_title_1')}<br />
              <span className="italic text-primary">{t('pages.home.cta_title_2')}</span>
            </h2>
            <p className="text-xl text-slate-500 font-light mb-14 leading-relaxed">
              {t('pages.home.cta_desc')}
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button 
                onClick={onOpenSelection}
                className="btn-primary px-12 py-5 text-xl rounded-full font-bold shadow-2xl"
              >
                {t('pages.home.cta_btn_book')}
              </button>
              <button 
                onClick={() => navigate('/about#contact')}
                className="px-12 py-5 text-xl bg-white text-text-main border border-slate-200 rounded-full font-bold hover:bg-slate-50 transition-all shadow-lg"
              >
                {t('pages.home.cta_btn_private')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  const { t } = useLanguage();
  return (
    <footer className="bg-slate-50 pt-32 pb-16 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start gap-16 mb-24">
          <div className="max-w-xs">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-md">
                <span className="text-white font-display font-medium text-xl">P</span>
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-text-main">
                PREMIUM <span className="font-medium italic">TOURS</span>
              </span>
            </div>
            <p className="text-slate-400 font-light text-sm leading-relaxed">
              Crafting exclusive small-group journeys through the heart of the Netherlands since 2019.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-12 md:gap-24">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-text-main mb-6">Explore</p>
              <ul className="space-y-4">
                <li><Link to="/tours" className="text-sm text-slate-400 hover:text-primary transition-colors">All Tours</Link></li>
                <li><Link to="/about" className="text-sm text-slate-400 hover:text-primary transition-colors">About Us</Link></li>
                <li><Link to="/about#contact" className="text-sm text-slate-400 hover:text-primary transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-text-main mb-6">Connect</p>
              <ul className="space-y-4">
                <li><a href="#" className="text-sm text-slate-400 hover:text-primary transition-colors">Instagram</a></li>
                <li><a href="#" className="text-sm text-slate-400 hover:text-primary transition-colors">Facebook</a></li>
                <li><a href="#" className="text-sm text-slate-400 hover:text-primary transition-colors">TripAdvisor</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[10px] font-bold tracking-widest text-slate-300 uppercase">
            {t('global.footer.copyright')}
          </p>
          <div className="flex gap-10">
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4 opacity-30 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-500" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-4 opacity-30 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-500" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-4 opacity-30 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-500" />
          </div>
        </div>
      </div>
    </footer>
  );
};

const HomePage = ({ onOpenSelection, onSelectIndividual }: { onOpenSelection: () => void, onSelectIndividual: (tour: TourData) => void }) => {
  return (
    <>
      <Hero onOpenSelection={onOpenSelection} />
      <ValueProp />
      <ToursSlide onOpenSelection={onOpenSelection} onSelectIndividual={onSelectIndividual} />
      <MapSection />
      <SocialProof />
      <FinalCTA onOpenSelection={onOpenSelection} />
    </>
  );
};

const ScrollToHash = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      setTimeout(() => {
        const id = location.hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 150);
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  return null;
};

const AppContent = () => {
  const [selectedTour, setSelectedTour] = useState<TourData | null>(null);
  const [isSelectionOpen, setIsSelectionOpen] = useState(false);

  const handleOpenSelection = () => setIsSelectionOpen(true);
  
  const handleSelectFromMenu = (tour: TourData) => {
    setIsSelectionOpen(false);
    // Tiny delay to let selection modal close before opening specific tour modal
    setTimeout(() => {
      setSelectedTour(tour);
    }, 350);
  };

  return (
    <main className="font-sans relative min-h-screen bg-white flex flex-col">
      <ScrollToHash />
      <Navbar onOpenSelection={handleOpenSelection} />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage onOpenSelection={handleOpenSelection} onSelectIndividual={setSelectedTour} />} />
          <Route path="/tours" element={<ToursPage />} />
          <Route path="/about" element={<AboutUsPage />} />
        </Routes>
      </div>
      <Footer />
      
      <TourSelectionModal 
        isOpen={isSelectionOpen} 
        onClose={() => setIsSelectionOpen(false)} 
        onSelect={handleSelectFromMenu} 
      />

      <TourModal 
        isOpen={!!selectedTour} 
        onClose={() => setSelectedTour(null)} 
        tourData={selectedTour} 
      />
    </main>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <Router>
        <AppContent />
      </Router>
    </LanguageProvider>
  );
}
