import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { TOURS, TourData } from '../data/tours';
import { Clock, Users, ArrowRight, Star, Sparkles, MapPin, Check } from 'lucide-react';
import { TourModal } from '../components/TourModal';

// ── Parallax Tour Card ────────────────────────────────────────────────────
const TourCard = ({
  tour,
  idx,
  onSelect,
}: {
  tour: TourData;
  idx: number;
  onSelect: (tour: TourData) => void;
}) => {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const tourKey = `tours.${tour.id}`;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  const tagGold = idx === 0;
  const tagColors = [
    'border-[#CA8A04]/40 text-[#CA8A04] bg-[#CA8A04]/5',
    'border-primary/40 text-primary bg-primary/5',
    'border-sky-500/40 text-sky-600 bg-sky-500/5',
  ];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="relative grid lg:grid-cols-2 gap-0 min-h-[75vh] overflow-hidden rounded-[3rem] border border-white/60 shadow-xl"
      style={{ background: 'rgba(255,255,255,0.7)', backdropFilter: 'blur(30px)' }}
    >
      {/* ── Cinematic Photo Side ── */}
      <div
        className={`relative overflow-hidden min-h-[40vh] lg:min-h-full ${idx % 2 !== 0 ? 'lg:order-2' : ''}`}
      >
        <motion.img
          style={{ y: imgY }}
          src={tour.gallery[1] || tour.gallery[0] || tour.gallery[2]}
          alt={t(tourKey + '.title') as string}
          className="absolute inset-0 w-full h-[115%] object-cover top-[-7.5%]"
        />
        {/* Overlay gradients (light mode) */}
        <div className="absolute inset-0 bg-gradient-to-t from-white/40 via-transparent to-transparent lg:hidden" />
        <div
          className={`absolute inset-0 hidden lg:block ${
            idx % 2 !== 0
              ? 'bg-gradient-to-l from-white/5 via-transparent to-white/60'
              : 'bg-gradient-to-r from-white/5 via-transparent to-white/60'
          }`}
        />

        {/* Ghost index number (light) */}
        <div className="absolute bottom-6 left-6 lg:hidden">
          <span className="ghost-number-light text-9xl">
            0{idx + 1}
          </span>
        </div>

        {/* Tag badge */}
        <div className="absolute top-8 left-8">
          <span
            className={`px-4 py-2 text-[10px] font-bold tracking-[0.3em] uppercase rounded-full border backdrop-blur-md shadow-sm ${tagColors[idx]}`}
          >
            {t(tourKey + '.tag') as string}
          </span>
        </div>
      </div>

      {/* ── Content Side ── */}
      <div
        className={`relative flex flex-col justify-center px-8 py-14 lg:px-16 xl:px-20 ${
          idx % 2 !== 0 ? 'lg:order-1' : ''
        }`}
      >
        {/* Ghost index — desktop only (light mode) */}
        <span className="absolute top-4 right-8 ghost-number-light leading-none opacity-40 select-none pointer-events-none hidden lg:block">
          0{idx + 1}
        </span>

        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-8">
            <span className="text-[11px] font-bold tracking-[0.4em] uppercase text-slate-400">
              Exp. 0{idx + 1}
            </span>
            {tagGold && (
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-[#CA8A04] text-[9px] font-bold uppercase tracking-widest">
                <Star className="w-2.5 h-2.5 fill-current" /> {t('tours.dutch-classics.tag') as string}
              </span>
            )}
          </div>

          <h2
            className="font-display font-medium text-text-main leading-tight mb-4"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', letterSpacing: '-0.03em' }}
          >
            {t(tourKey + '.title') as string}
          </h2>

          <div className="rule-gold mb-8 block opacity-20" />

          {/* Meta badges */}
          <div className="flex flex-wrap gap-4 mb-8">
            {[
              { icon: Clock, label: t(tourKey + '.duration_val'), color: 'text-primary' },
              { icon: Users, label: t('pages.tours.card_guests'), color: 'text-primary' },
              { icon: MapPin, label: t('pages.tours.card_pickup'), color: 'text-[#CA8A04]' }
            ].map((meta, i) => (
              <div key={i} className="flex items-center gap-2.5 px-4 py-2 rounded-xl bg-white/40 border border-white/80 text-slate-600 text-xs font-semibold shadow-sm">
                <meta.icon className={`w-4 h-4 ${meta.color}`} />
                {meta.label as string}
              </div>
            ))}
          </div>

          <p className="text-slate-500 font-light leading-relaxed text-lg mb-10 max-w-lg">
            {t(tourKey + '.description') as string}
          </p>

          {/* Highlights list */}
          <ul className="space-y-3 mb-12">
            {(Array.isArray(t(tourKey + '.highlights')) ? (t(tourKey + '.highlights') as string[]) : []).slice(0, 3).map((h, i) => (
              <li key={i} className="flex items-start gap-4 text-sm text-slate-400 font-light">
                <Check className="mt-1 w-4 h-4 text-primary shrink-0" />
                {h}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-8 flex-wrap pt-8 border-t border-slate-100">
            <div>
              <p className="text-[10px] font-bold tracking-[0.4em] uppercase text-slate-300 mb-1">
                {t('global.booking.from') as string}
              </p>
              <p className="text-4xl font-display font-medium text-text-main">
                €{tour.priceBase.toFixed(2).replace('.', ',')}
              </p>
            </div>
            <button
              onClick={() => onSelect(tour)}
              className="btn-primary px-10 py-4 font-bold rounded-full flex items-center gap-4 text-lg"
            >
              {t('pages.tours.btn_check') as string}
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// ── Main Tours Page ────────────────────────────────────────────────────────
export const ToursPage = () => {
  const { t } = useLanguage();
  const [selectedTour, setSelectedTour] = useState<TourData | null>(null);

  return (
    <div className="min-h-screen bg-aurora grain-overlay">
      {/* ── Hero Header ─────────────────────────────────── */}
      <div className="relative pt-44 pb-24 px-6 overflow-hidden">
        <div className="absolute top-20 right-[-5%] ghost-number-light select-none">
          TOURS
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <span className="inline-flex items-center gap-2.5 px-6 py-2 rounded-full text-[10px] font-bold tracking-[0.4em] uppercase text-primary/70 border border-primary/20 luminous-badge-light">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Boutique Experiences
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-medium text-text-main leading-none mb-10"
            style={{ fontSize: 'clamp(4rem, 10vw, 9rem)', letterSpacing: '-0.04em' }}
          >
            {t('pages.tours.hero_title') as string}
            <span className="italic text-primary">{t('pages.tours.hero_title_italic') as string}</span>
          </motion.h1>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'left' }}
            className="rule-gold mb-12 block opacity-30"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="text-slate-500 font-light text-xl max-w-2xl leading-relaxed"
          >
            {t('pages.tours.hero_desc') as string}
          </motion.p>
        </div>
      </div>

      {/* ── Tour Cards ───────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 pb-40 flex flex-col gap-16">
        {TOURS.map((tour, idx) => (
          <TourCard key={tour.id} tour={tour} idx={idx} onSelect={setSelectedTour} />
        ))}
      </div>

      <TourModal isOpen={!!selectedTour} onClose={() => setSelectedTour(null)} tourData={selectedTour} />
    </div>
  );
};
