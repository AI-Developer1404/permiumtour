import React, { useState, useEffect } from 'react';
import { 
  Clock, 
  Users, 
  ShieldCheck, 
  CheckCircle2, 
  XCircle, 
  ChevronLeft, 
  ChevronRight,
  Headphones,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { TourData } from '../data/tours';

interface TourModalProps {
  isOpen: boolean;
  onClose: () => void;
  tourData: TourData | null;
}

export const TourModal: React.FC<TourModalProps> = ({ isOpen, onClose, tourData }) => {
  const { t } = useLanguage();
  const [currentImg, setCurrentImg] = useState(0);

  // Widget State
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [addon, setAddon] = useState<'standard' | 'audio'>('standard');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [isFormValid, setIsFormValid] = useState(false);
  const [total, setTotal] = useState(0);

  // Reset image when tour changes
  useEffect(() => {
    setCurrentImg(0);
    setAdults(2);
    setChildren(0);
    setDate('');
    setTime('');
    setAddon('standard');
  }, [tourData]);

  useEffect(() => {
    if (!tourData) return;
    
    setIsFormValid(!!date && !!time && (adults > 0 || children > 0));
    
    const audioPrice = 15;
    const addonCost = addon === 'audio' ? audioPrice : 0;
    
    const totalAdults = adults * (tourData.priceBase + addonCost);
    const totalChildren = children * (tourData.childPriceBase + addonCost);
    
    setTotal(totalAdults + totalChildren);
  }, [date, time, addon, adults, children, tourData]);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  // Prevent background scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset' };
  }, [isOpen]);

  if (!isOpen || !tourData) return null;

  const images = tourData.gallery;
  const nextImg = () => setCurrentImg((prev) => (prev + 1) % images.length);
  const prevImg = () => setCurrentImg((prev) => (prev - 1 + images.length) % images.length);

  // Helper bindings
  const tourKey = `tours.${tourData.id}`;
  const hlCount = t(`${tourKey}.highlights`); 
  const incCount = t(`${tourKey}.included`);
  const excCount = t(`${tourKey}.excluded`);
  
  // They are arrays in our translation dictionary!
  const highlights = Array.isArray(hlCount) ? hlCount : [];
  const included = Array.isArray(incCount) ? incCount : [];
  const excluded = Array.isArray(excCount) ? excCount : [];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center">
        {/* Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-surface-dark/80 backdrop-blur-sm"
        />

        {/* Modal Content */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="relative w-full max-w-7xl max-h-[90vh] bg-bg rounded-[2rem] md:rounded-[3rem] shadow-2xl overflow-y-auto overflow-x-hidden border border-white/20 z-10 m-4 flex flex-col"
        >
          {/* Close Button Header */}
          <div className="sticky top-0 w-full flex justify-between items-center p-6 bg-bg/90 backdrop-blur-md border-b border-slate-200 z-50">
            <h2 className="font-display font-medium text-text-main text-lg truncate pr-4">{t(`${tourKey}.title`)}</h2>
            <button 
              onClick={onClose}
              className="w-10 h-10 shrink-0 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-full flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 md:p-10 flex flex-col lg:flex-row gap-8 lg:gap-12 relative">
            {/* LEFT COLUMN: Content */}
            <div className="w-full lg:w-2/3">
              
              {/* Image Carousel */}
              <div className="relative h-[300px] md:h-[450px] rounded-3xl overflow-hidden mb-10 shadow-lg group">
                <img 
                  src={images[currentImg]} 
                  alt={t(`${tourKey}.title`)} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-x-0 bottom-0 py-4 flex justify-center gap-2 bg-gradient-to-t from-black/50 to-transparent">
                  {images.map((_, idx) => (
                    <button 
                      key={idx}
                      onClick={(e) => { e.stopPropagation(); setCurrentImg(idx); }}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${currentImg === idx ? 'w-8 bg-primary' : 'w-4 bg-white/60'}`}
                    />
                  ))}
                </div>
                {images.length > 1 && (
                  <>
                    <button 
                      onClick={(e) => { e.stopPropagation(); prevImg(); }} 
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/40 transition-colors cursor-pointer opacity-0 group-hover:opacity-100 shadow-sm"
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </button>
                    <button 
                      onClick={(e) => { e.stopPropagation(); nextImg(); }} 
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/40 transition-colors cursor-pointer opacity-0 group-hover:opacity-100 shadow-sm"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>
                  </>
                )}
              </div>

              <h1 className="text-3xl md:text-4xl font-display font-medium text-text-main mb-8">
                {t(`${tourKey}.title`)}
              </h1>

              {/* Quick Facts */}
              <div className="flex flex-wrap gap-4 md:gap-8 mb-10 pb-10 border-b border-slate-200">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-primary shadow-sm">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-500">{t('global.booking.duration')}</p>
                    <p className="font-medium text-text-main">{t(`${tourKey}.duration_val`)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-secondary shadow-sm">
                    <Headphones className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-500">{t('global.booking.guide')}</p>
                    <p className="font-medium text-text-main">{t(`${tourKey}.guide_val`)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-accent-cyan shadow-sm">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-500">{t('global.booking.cancellation')}</p>
                    <p className="font-medium text-text-main">{t(`${tourKey}.cancellation_val`)}</p>
                  </div>
                </div>
              </div>

              {/* Intro */}
              <p className="text-lg text-slate-600 font-light leading-relaxed mb-10">
                {t(`${tourKey}.intro`)}
              </p>

              {/* Highlights */}
              <h3 className="text-2xl font-display font-medium text-text-main mb-6">{t('global.booking.highlights')}</h3>
              <ul className="space-y-4 mb-10">
                {highlights.map((text: string, i: number) => (
                  <li key={i} className="flex gap-4">
                    <div className="mt-1.5 w-2 h-2 rounded-full bg-primary shrink-0" />
                    <span className="text-slate-600 font-light">{text}</span>
                  </li>
                ))}
              </ul>

              {/* Included / Excluded */}
              <div className="grid md:grid-cols-2 gap-6 mb-12">
                <div className="bg-white p-6 md:p-8 rounded-[2rem] border border-slate-100 shadow-sm">
                  <h4 className="font-bold text-text-main mb-6 flex items-center gap-2">
                    <CheckCircle2 className="text-green-500 w-5 h-5" /> {t('global.booking.included')}
                  </h4>
                  <ul className="space-y-3">
                    {included.map((text: string, i: number) => (
                      <li key={i} className="flex gap-3 text-slate-600 font-light text-sm">
                        <CheckCircle2 className="w-4 h-4 text-green-500/60 mt-0.5 shrink-0" />
                        {text}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-white p-6 md:p-8 rounded-[2rem] border border-slate-100 shadow-sm">
                  <h4 className="font-bold text-text-main mb-6 flex items-center gap-2">
                    <XCircle className="text-red-400 w-5 h-5" /> {t('global.booking.excluded')}
                  </h4>
                  <ul className="space-y-3">
                    {excluded.map((text: string, i: number) => (
                      <li key={i} className="flex gap-3 text-slate-600 font-light text-sm">
                        <XCircle className="w-4 h-4 text-red-300 mt-0.5 shrink-0" />
                        {text}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Route Map */}
              <h3 className="text-2xl font-display font-medium text-text-main mb-6">{t('global.booking.meeting_point')}</h3>
              <div className="h-64 md:h-80 rounded-[2rem] bg-slate-200 overflow-hidden mb-4 relative border border-slate-200 grayscale contrast-125 hover:grayscale-0 transition-all duration-700">
                <iframe 
                  width="100%" 
                  height="100%" 
                  frameBorder="0" 
                  style={{ border: 0 }}
                  src={`https://maps.google.com/maps?saddr=${tourData.mapOrigin}&daddr=${tourData.mapDestination}&output=embed`}
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Google Maps Route"
                ></iframe>
                <div className="absolute top-4 left-4 glass-effect px-4 py-2 rounded-xl backdrop-blur-md shadow-sm pointer-events-none">
                  <p className="text-xs font-bold text-text-main">{tourData.mapOrigin.replace('+', ' ')}</p>
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest">→ {tourData.mapDestination.replace('+', ' ')}</p>
                </div>
              </div>

            </div>

            {/* RIGHT COLUMN: Sticky Widget */}
            <div className="w-full lg:w-1/3">
              <div className="lg:sticky lg:top-8 bg-white/70 backdrop-blur-3xl p-6 md:p-8 rounded-[2rem] border border-white shadow-xl shadow-slate-200/50">
                <p className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-1">{t('global.booking.from')}</p>
                <div className="flex items-end gap-2 mb-8">
                  <span className="text-4xl font-display font-bold text-text-main">€{tourData.priceBase.toFixed(2).replace('.', ',')}</span>
                  <span className="mb-1 text-slate-500 font-light">p.p.</span>
                </div>

                <div className="space-y-6">
                  {/* Addons */}
                  <div>
                    <label className="block text-sm font-bold text-text-main mb-3">{t('global.booking.add_on')}</label>
                    <div className="space-y-3 text-sm">
                      <label className="flex items-center gap-3 cursor-pointer group">
                        <input type="radio" checked={addon === 'standard'} onChange={() => setAddon('standard')} className="w-5 h-5 text-primary bg-slate-100 border-slate-300 focus:ring-primary focus:ring-2 accent-primary cursor-pointer" />
                        <span className="text-slate-600 font-medium group-hover:text-primary transition-colors">{t('global.booking.standard')}</span>
                      </label>
                      <label className="flex items-center gap-3 cursor-pointer group">
                        <input type="radio" checked={addon === 'audio'} onChange={() => setAddon('audio')} className="w-5 h-5 text-primary bg-slate-100 border-slate-300 focus:ring-primary focus:ring-2 accent-primary cursor-pointer" />
                        <span className="text-slate-600 font-medium group-hover:text-primary transition-colors">{t('global.booking.with_audio')}</span>
                      </label>
                    </div>
                  </div>

                  {/* Date & Time */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-text-main mb-2">{t('global.booking.select_date')}</label>
                      <input 
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-slate-600 cursor-pointer shadow-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-text-main mb-2">{t('global.booking.time_slot')}</label>
                      <select 
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-slate-600 cursor-pointer shadow-sm appearance-none"
                      >
                        <option value="" disabled>{t('global.booking.select_time')}</option>
                        <option value="09:00">09:00</option>
                        <option value="11:00">11:00</option>
                        <option value="13:00">13:00</option>
                        <option value="15:00">15:00</option>
                      </select>
                    </div>
                  </div>

                  {/* Guest Counter */}
                  <div>
                    <label className="block text-sm font-bold text-text-main mb-3">{t('global.booking.guests')}</label>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-slate-700">{t('global.booking.adults')}</span>
                        <div className="flex items-center gap-3">
                          <button onClick={() => setAdults(Math.max(0, adults - 1))} className="w-8 h-8 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:text-primary hover:border-primary transition-colors shadow-sm cursor-pointer">-</button>
                          <span className="w-6 text-center text-text-main font-bold">{adults}</span>
                          <button onClick={() => setAdults(adults + 1)} className="w-8 h-8 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:text-primary hover:border-primary transition-colors shadow-sm cursor-pointer">+</button>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-slate-700">{t('global.booking.children')}</span>
                        <div className="flex items-center gap-3">
                          <button onClick={() => setChildren(Math.max(0, children - 1))} className="w-8 h-8 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:text-primary hover:border-primary transition-colors shadow-sm cursor-pointer">-</button>
                          <span className="w-6 text-center text-text-main font-bold">{children}</span>
                          <button onClick={() => setChildren(children + 1)} className="w-8 h-8 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:text-primary hover:border-primary transition-colors shadow-sm cursor-pointer">+</button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Total & Submit */}
                  <div className="pt-6 border-t border-slate-200 mt-8">
                    <div className="flex justify-between items-center mb-6">
                      <span className="font-bold text-slate-500 uppercase tracking-widest text-sm">{t('global.booking.total')}</span>
                      <span className="text-2xl font-display font-bold text-text-main">€{total.toFixed(2).replace('.', ',')}</span>
                    </div>
                    
                    {!isFormValid && (
                      <p className="text-xs text-red-500 font-medium mb-4 text-center">{t('global.booking.required_fields')}</p>
                    )}

                    <div className="flex flex-col gap-3">
                      <button 
                        disabled={!isFormValid}
                        className={`btn-primary w-full py-4 rounded-full font-bold text-center ${!isFormValid ? 'opacity-50 cursor-not-allowed hover:-translate-y-0 hover:shadow-none' : ''}`}
                      >
                        {t('global.booking.book_now')}
                      </button>
                      <button 
                        disabled={!isFormValid}
                        className={`btn-outline w-full py-4 rounded-full font-bold text-center ${!isFormValid ? 'opacity-50 cursor-not-allowed hover:-translate-y-0 hover:shadow-none hover:bg-transparent hover:text-primary' : ''}`}
                      >
                        {t('global.booking.add_to_cart')}
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
