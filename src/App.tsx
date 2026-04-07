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
  Twitter
} from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform, useMotionValueEvent } from 'motion/react';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { TourModal } from './components/TourModal';
import { TOURS, TourData } from './data/tours';

const Navbar = () => {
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
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'py-4 glass-effect shadow-sm' : 'py-6 bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center shadow-md">
            <span className="text-white font-display font-medium text-xl">P</span>
          </div>
          <span className={`font-display font-bold text-xl tracking-tight ${isScrolled ? 'text-text-main' : 'text-white'}`}>
            PREMIUM <span className="font-medium italic">TOURS</span>
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {['tours', 'why_us', 'routes', 'reviews'].map((item) => (
            <a 
              key={item} 
              href={`#${item}`}
              className={`text-sm font-medium transition-colors hover:text-primary ${isScrolled ? 'text-slate-600' : 'text-white/90'}`}
            >
              {t(`global.nav.${item}`)}
            </a>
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

          <button className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 shadow-lg cursor-pointer ${isScrolled ? 'btn-primary' : 'bg-white text-surface-dark hover:bg-slate-100/90'}`}>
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
            className="absolute top-full left-0 right-0 bg-white border-t border-neutral-100 p-6 flex flex-col gap-4 md:hidden shadow-2xl"
          >
            {['tours', 'why_us', 'routes', 'reviews'].map((item) => (
              <a 
                key={item} 
                href={`#${item}`}
                className="text-lg font-medium text-text-main"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t(`global.nav.${item}`)}
              </a>
            ))}
            <div className="flex gap-4 pt-4 border-t border-neutral-100">
              {languages.map((l) => (
                <button 
                  key={l}
                  onClick={() => setLang(l)}
                  className={`text-sm font-bold cursor-pointer ${lang === l ? 'text-primary' : 'text-neutral-400'}`}
                >
                  {l}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const { t } = useLanguage();
  return (
    <section className="relative h-[90vh] min-h-[600px] flex items-center overflow-hidden bg-surface-dark">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?auto=format&fit=crop&q=80&w=2000" 
          alt="Amsterdam Canal" 
          className="w-full h-full object-cover opacity-80"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-surface-dark/80 via-surface-dark/40 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-bold tracking-widest uppercase mb-6 shadow-sm">
            {t('pages.home.hero_badge')}
          </span>
          <h1 className="text-5xl md:text-7xl font-display font-medium text-white leading-tight mb-6 drop-shadow-md">
            {t('pages.home.hero_title_1')} <br />
            <span className="font-bold italic">{t('pages.home.hero_title_2')}</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 font-light leading-relaxed mb-10 max-w-2xl drop-shadow-sm">
            {t('pages.home.hero_desc')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#tours" className="btn-primary px-8 py-4 rounded-full font-bold flex items-center justify-center gap-2 group cursor-pointer inline-flex">
              {t('pages.home.hero_btn_explore')}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </a>
            <button className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full font-medium hover:bg-white/20 transition-all duration-300 cursor-pointer">
              {t('pages.home.hero_btn_custom')}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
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
      icon: <Zap className="w-6 h-6" />,
      title: t('pages.home.value_2_title'),
      desc: t('pages.home.value_2_desc')
    },
    {
      icon: <Coffee className="w-6 h-6" />,
      title: t('pages.home.value_3_title'),
      desc: t('pages.home.value_3_desc')
    }
  ];

  return (
    <section id="why_us" className="py-24 relative bg-bg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-4">{t('pages.home.values_subtitle')}</h2>
          <p className="text-4xl font-display font-medium text-text-main mb-6">{t('pages.home.values_title')}</p>
          <p className="text-lg text-slate-600 font-light">{t('pages.home.values_desc')}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {props.map((prop, idx) => (
            <div 
              key={idx}
              className="p-8 rounded-3xl bg-white shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-bg flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                {prop.icon}
              </div>
              <h3 className="text-xl font-display font-medium text-text-main mb-4">{prop.title}</h3>
              <p className="text-slate-600 leading-relaxed font-light">{prop.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Tours = ({ onSelectTour }: { onSelectTour: (tour: TourData) => void }) => {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLElement>(null);

  // Hook into the scroll progress specifically for this 300vh tall section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Calculate which tour should be active based on scroll depth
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
    // Calculate the percentage where this index naturally triggers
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
      className="relative w-full h-[300vh] bg-black"
    >
      <div className="sticky top-0 h-screen w-full flex items-center overflow-hidden">
        {/* Background Cinematic Image */}
        <AnimatePresence mode="wait">
          <motion.img
            key={activeIndex}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.8, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            src={activeTour.gallery[0]}
            className="absolute inset-0 w-full h-full object-cover"
            alt="Background"
          />
        </AnimatePresence>
        
        {/* Gradients to blend UI into image */}
        <div className="absolute inset-0 bg-gradient-to-t from-surface-dark/95 via-surface-dark/40 to-transparent z-0" />
        <div className="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-surface-dark/80 to-transparent z-0 pointer-events-none" />

        {/* Main Content Container */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 h-full flex flex-col justify-end pb-16 md:pb-24">

          {/* Top Centered Floating Title */}
          <div className="absolute top-32 left-1/2 -translate-x-1/2 text-center w-full px-6">
            <div className="inline-block px-8 py-2 md:py-3 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-white/90 text-xs md:text-sm uppercase tracking-widest font-bold mb-6">
              {t('pages.home.hero_badge')}
            </div>
            <motion.h2 
              key={`title-${activeIndex}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-6xl lg:text-7xl font-display font-light text-white leading-tight drop-shadow-2xl max-w-4xl mx-auto"
            >
              {t(tourKey + '.title')}
            </motion.h2>
          </div>

          <div className="flex flex-col lg:flex-row justify-between items-end gap-12 lg:gap-8">
            
            {/* Left Column: Details & CTA */}
            <div className="w-full lg:w-1/3 text-white">
              <motion.div
                key={`desc-${activeIndex}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h3 className="text-2xl md:text-3xl font-display font-medium mb-2">{t(tourKey + '.title')}</h3>
                <p className="text-sm font-medium text-white/50 tracking-widest uppercase mb-8">{t('pages.home.tour_card_from')} €{activeTour.priceBase.toFixed(2).replace('.', ',')}</p>
                
                {/* Fake Avatars Row */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex -space-x-4">
                    {[1, 2, 3, 4].map(i => (
                      <img key={i} src={`https://picsum.photos/seed/face${i}/100/100`} alt="Avatar" className="w-10 h-10 rounded-full border-2 border-surface-dark object-cover" />
                    ))}
                    <div className="w-10 h-10 rounded-full border-2 border-surface-dark bg-white/20 backdrop-blur-md flex items-center justify-center text-xs font-bold text-white relative z-10">
                      +32
                    </div>
                  </div>
                  <span className="text-xs font-medium text-white/70">People Joined</span>
                </div>

                <p className="text-slate-300 font-light leading-relaxed mb-10 line-clamp-3">
                  {t(tourKey + '.description')}
                </p>

                <button 
                  onClick={() => onSelectTour(activeTour)}
                  className="bg-white text-surface-dark px-8 py-3.5 rounded-full font-bold flex items-center justify-center gap-3 hover:bg-slate-200 transition-colors cursor-pointer group"
                >
                  {t('global.booking.book_now')}
                  <div className="w-8 h-8 rounded-full bg-surface-dark text-white flex items-center justify-center group-hover:translate-x-1 transition-transform">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </button>
              </motion.div>

              {/* Pagination / Progress Bar */}
              <div className="mt-16 flex items-center gap-4">
                <span className="text-3xl font-display font-light">0{activeIndex + 1}</span>
                <span className="text-white/40">/0{TOURS.length}</span>
                <div className="flex-grow h-[1px] bg-white/20 ml-4 relative overflow-hidden rounded-full">
                  <motion.div 
                    className="absolute top-0 left-0 bottom-0 bg-white"
                    initial={{ width: '0%' }}
                    animate={{ width: `${((activeIndex + 1) / TOURS.length) * 100}%` }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Dynamic Horizontal Cards Showcase */}
            <div className="w-full lg:w-2/3 flex items-end justify-start lg:justify-end gap-3 md:gap-4 overflow-x-auto pb-4 hide-scrollbar">
              {TOURS.map((tour, idx) => {
                const isActive = idx === activeIndex;
                
                return (
                  <div 
                    key={tour.id}
                    onClick={() => handleCardClick(idx)}
                    className={`
                      relative rounded-3xl overflow-hidden shadow-2xl cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] flex-shrink-0
                      ${isActive ? 'w-64 md:w-80 lg:w-96 h-80 md:h-96 border border-white/20 ring-4 ring-white/10 shrink-0' : 'w-24 md:w-32 lg:w-40 h-64 md:h-72 opacity-50 hover:opacity-100 mt-auto shrink-0'}
                    `}
                  >
                    <img 
                      src={tour.gallery[1] || tour.gallery[0]} 
                      alt="Tour Preview" 
                      className="w-full h-full object-cover" 
                    />
                    <div className={`absolute inset-0 bg-black/30 transition-opacity ${isActive ? 'opacity-50' : 'opacity-20 max-h-full'}`} />
                    
                    {/* Content overlay for the active featured card */}
                    <div className={`absolute inset-x-0 bottom-0 p-5 md:p-6 transition-opacity duration-500 delay-300 ${isActive ? 'opacity-100' : 'opacity-0'}`}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-white font-bold text-sm md:text-base drop-shadow-md truncate pr-2">{t(`tours.${tour.id}.title`)}</span>
                        <span className="text-white/80 text-xs font-medium tracking-widest">{t(`tours.${tour.id}.duration_val`)}</span>
                      </div>
                      <p className="text-white/70 text-xs font-light tracking-wide line-clamp-2">
                        {t(`tours.${tour.id}.tag`)} Tour
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>
        
        {/* Utility styling to hide scrollbar while keeping functionality */}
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
    <section id="routes" className="py-24 relative bg-aurora border-y border-blue-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative z-10">
            <h2 className="text-sm font-bold text-secondary tracking-widest uppercase mb-4">{t('pages.home.map_subtitle')}</h2>
            <p className="text-4xl font-display font-medium text-text-main mb-6">{t('pages.home.map_title_1')} <br /><span className="text-gradient-vibrant font-bold text-transparent bg-clip-text">{t('pages.home.map_title_2')}</span></p>
            <p className="text-lg text-slate-700 font-light mb-8">
              {t('pages.home.map_desc')}
            </p>
            
            <div className="space-y-6">
              {[
                { step: "01", title: t('pages.home.map_step_1_title'), desc: t('pages.home.map_step_1_desc') },
                { step: "02", title: t('pages.home.map_step_2_title'), desc: t('pages.home.map_step_2_desc') },
                { step: "03", title: t('pages.home.map_step_3_title'), desc: t('pages.home.map_step_3_desc') }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-6 group">
                  <span className="font-medium font-display text-2xl text-primary transition-colors duration-300">{item.step}</span>
                  <div>
                    <h4 className="font-medium text-text-main mb-1 group-hover:text-primary transition-colors">{item.title}</h4>
                    <p className="text-sm text-slate-600 font-light">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10">
            <div className="aspect-square rounded-[3rem] shadow-2xl relative overflow-hidden group border border-white">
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
                className="grayscale contrast-125 hover:grayscale-0 transition-all duration-700 h-full w-full"
              ></iframe>
              <div className="absolute top-6 left-6 glass-effect px-6 py-3 rounded-2xl shadow-sm pointer-events-none backdrop-blur-xl border border-white/40">
                <p className="text-xs font-bold text-primary mb-1 uppercase tracking-widest">{t('pages.home.map_widget_placeholder')}</p>
                <p className="text-sm font-medium text-text-main">Amsterdam → Zaanse Schans</p>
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
    <section id="reviews" className="py-24 relative bg-surface-dark text-white overflow-hidden">
      <div className="absolute inset-0 bg-aurora-dark opacity-80" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-sm font-bold text-secondary tracking-widest uppercase mb-4">{t('pages.home.reviews_subtitle')}</h2>
          <p className="text-4xl font-display font-medium mb-6">{t('pages.home.reviews_title_1')}<span className="text-secondary italic">{t('pages.home.reviews_title_2')}</span></p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-24">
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
            <div key={idx} className="p-10 rounded-[2rem] glass-dark relative hover:bg-white/5 transition-colors duration-300">
              <div className="flex gap-1 mb-6">
                {[...Array(item.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />)}
              </div>
              <p className="text-xl font-light leading-relaxed mb-8 italic text-slate-200">"{item.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-display font-bold text-xl">
                  {item.name.charAt(0)}
                </div>
                <div>
                  <p className="font-medium text-white">{item.name}</p>
                  <p className="text-xs text-secondary/70 uppercase tracking-widest">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-8">{t('pages.home.social_prompt')}</p>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="aspect-square rounded-xl bg-white/5 overflow-hidden group relative cursor-pointer">
                <img 
                  src={`https://picsum.photos/seed/travel${i}/400/400`} 
                  alt="Social Post" 
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30 backdrop-blur-[2px]">
                  <Instagram className="w-6 h-6 text-white" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const FinalCTA = () => {
  const { t } = useLanguage();
  return (
    <section className="py-24 relative bg-bg border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative rounded-[3rem] glass-effect border border-white p-12 md:p-20 overflow-hidden text-center shadow-sm">
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-display font-medium text-text-main mb-8">
              {t('pages.home.cta_title_1')}<span className="text-gradient-vibrant font-bold text-transparent bg-clip-text">{t('pages.home.cta_title_2')}</span>
            </h2>
            <p className="text-lg text-slate-600 font-light mb-12">
              {t('pages.home.cta_desc')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#tours" className="btn-primary px-10 py-4 text-base rounded-full font-medium inline-block cursor-pointer">
                {t('pages.home.cta_btn_book')}
              </a>
              <button className="px-10 py-4 text-base bg-white text-text-main border border-slate-200 rounded-full font-medium hover:bg-slate-50 transition-colors duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-300">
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
    <footer className="bg-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-slate-500 font-light">
            {t('global.footer.copyright')}
          </p>
          <div className="flex gap-8">
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4 opacity-40 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-4 opacity-40 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-4 opacity-40 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300" />
          </div>
        </div>
      </div>
    </footer>
  );
};

const AppContent = () => {
  const [selectedTour, setSelectedTour] = useState<TourData | null>(null);

  return (
    <main className="font-sans relative min-h-screen bg-bg">
      <Navbar />
      <Hero />
      <ValueProp />
      <Tours onSelectTour={setSelectedTour} />
      <MapSection />
      <SocialProof />
      <FinalCTA />
      <Footer />
      
      {/* Immersive Tour Modal Popup */}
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
      <AppContent />
    </LanguageProvider>
  );
}
