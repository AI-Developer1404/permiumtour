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
  Minus,
  Plus
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const images = [
  "https://images.unsplash.com/photo-1549082984-1323b94df9a6?auto=format&fit=crop&q=80&w=1200",
  "https://images.unsplash.com/photo-1587595431973-160d0d94add1?auto=format&fit=crop&q=80&w=1200",
  "https://images.unsplash.com/photo-1610486001229-2ec8bb3dfffe?auto=format&fit=crop&q=80&w=1200",
  "https://images.unsplash.com/photo-1468436139062-f60a71c5c892?auto=format&fit=crop&q=80&w=1200",
  "https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?auto=format&fit=crop&q=80&w=1200"
];

export const TourPage = () => {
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

  const basePriceAdult = 49.50;
  const basePriceChild = 39.50;
  const audioPrice = 15;

  useEffect(() => {
    // Validate
    setIsFormValid(!!date && !!time && (adults > 0 || children > 0));
    
    // Calculate total
    const addonCost = addon === 'audio' ? audioPrice : 0;
    const totalAdults = adults * (basePriceAdult + addonCost);
    const totalChildren = children * (basePriceChild + addonCost);
    setTotal(totalAdults + totalChildren);
  }, [date, time, addon, adults, children]);

  const nextImg = () => setCurrentImg((prev) => (prev + 1) % images.length);
  const prevImg = () => setCurrentImg((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div className="max-w-7xl mx-auto px-6 py-24 min-h-screen">
      <div className="flex flex-col lg:flex-row gap-12 relative pt-12">
        {/* LEFT COLUMN: Content */}
        <div className="w-full lg:w-2/3">
          
          {/* Image Carousel */}
          <div className="relative h-[400px] md:h-[500px] rounded-3xl overflow-hidden mb-10 shadow-lg group">
            <img 
              src={images[currentImg]} 
              alt="Tour" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 py-4 flex justify-center gap-2 bg-gradient-to-t from-black/50 to-transparent">
              {images.map((_, idx) => (
                <button 
                  key={idx}
                  onClick={() => setCurrentImg(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${currentImg === idx ? 'w-8 bg-primary' : 'w-4 bg-white/60'}`}
                />
              ))}
            </div>
            <button onClick={prevImg} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/40 transition-colors cursor-pointer opacity-0 group-hover:opacity-100">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button onClick={nextImg} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/40 transition-colors cursor-pointer opacity-0 group-hover:opacity-100">
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          <h1 className="text-4xl md:text-5xl font-display font-bold text-text-main mb-8">
            {t('tour', 'title')}
          </h1>

          {/* Quick Facts */}
          <div className="flex flex-wrap gap-4 md:gap-8 mb-10 pb-10 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-bg flex items-center justify-center text-primary">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-slate-500">{t('booking', 'duration')}</p>
                <p className="font-medium text-text-main">{t('page', 'duration')}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-bg flex items-center justify-center text-secondary">
                <Headphones className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-slate-500">{t('booking', 'guide')}</p>
                <p className="font-medium text-text-main">{t('page', 'guide')}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-bg flex items-center justify-center text-accent-purple">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-slate-500">{t('booking', 'cancellation')}</p>
                <p className="font-medium text-text-main">{t('page', 'cancellation')}</p>
              </div>
            </div>
          </div>

          {/* Intro */}
          <p className="text-lg text-slate-600 font-light leading-relaxed mb-10">
            {t('tour', 'intro')}
          </p>

          {/* Highlights */}
          <h3 className="text-2xl font-display font-medium text-text-main mb-6">{t('booking', 'highlights')}</h3>
          <ul className="space-y-4 mb-10">
            {[1, 2, 3, 4].map((i) => (
              <li key={i} className="flex gap-4">
                <div className="mt-1 w-2 h-2 rounded-full bg-primary" />
                <span className="text-slate-600 font-light">{t('tour', `hl_${i}`)}</span>
              </li>
            ))}
          </ul>

          {/* Included / Excluded */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
              <h4 className="font-bold text-text-main mb-6 flex items-center gap-2">
                <CheckCircle2 className="text-green-500 w-5 h-5" /> {t('booking', 'included')}
              </h4>
              <ul className="space-y-3">
                {[1, 2, 3, 4].map((i) => (
                  <li key={i} className="flex gap-3 text-slate-600 font-light text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-500/50 mt-0.5 shrink-0" />
                    {t('tour', `inc_${i}`)}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
              <h4 className="font-bold text-text-main mb-6 flex items-center gap-2">
                <XCircle className="text-red-400 w-5 h-5" /> {t('booking', 'excluded')}
              </h4>
              <ul className="space-y-3">
                {[1, 2].map((i) => (
                  <li key={i} className="flex gap-3 text-slate-600 font-light text-sm">
                    <XCircle className="w-4 h-4 text-red-300 mt-0.5 shrink-0" />
                    {t('tour', `exc_${i}`)}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Meeting Point */}
          <h3 className="text-2xl font-display font-medium text-text-main mb-6">{t('booking', 'meeting_point')}</h3>
          <div className="h-64 rounded-[2rem] bg-slate-200 overflow-hidden mb-12 relative border border-slate-200 grayscale contrast-125">
            <iframe 
              width="100%" 
              height="100%" 
              frameBorder="0" 
              style={{ border: 0 }}
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m2!1s0x47c609c73d9e8df3%3A0x6b107e324bbdfd94!2sAmsterdam%20Centraal!5e0!3m2!1sen!2snl!4v1684347209140!5m2!1sen!2snl" 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Maps Meeting Point"
            ></iframe>
            <div className="absolute top-4 left-4 glass-effect px-4 py-2 rounded-xl backdrop-blur-md shadow-sm">
              <p className="text-xs font-bold text-text-main">Amsterdam Centraal</p>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest">Stationsplein</p>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Sticky Widget */}
        <div className="w-full lg:w-1/3">
          <div className="sticky top-32 glass-effect p-8 rounded-[2rem] border border-white shadow-xl">
            <p className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-2">{t('booking', 'from')}</p>
            <div className="flex items-end gap-2 mb-8">
              <span className="text-4xl font-display font-bold text-text-main">€49,50</span>
              <span className="mb-1 text-slate-500 font-light">p.p.</span>
            </div>

            <div className="space-y-6">
              {/* Addons */}
              <div>
                <label className="block text-sm font-bold text-text-main mb-3">{t('booking', 'add_on')}</label>
                <div className="space-y-3 text-sm">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input type="radio" checked={addon === 'standard'} onChange={() => setAddon('standard')} className="w-4 h-4 text-primary bg-slate-100 border-slate-300 focus:ring-primary focus:ring-2" />
                    <span className="text-slate-600 group-hover:text-primary transition-colors">{t('booking', 'standard')}</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input type="radio" checked={addon === 'audio'} onChange={() => setAddon('audio')} className="w-4 h-4 text-primary bg-slate-100 border-slate-300 focus:ring-primary focus:ring-2" />
                    <span className="text-slate-600 group-hover:text-primary transition-colors">{t('booking', 'with_audio')}</span>
                  </label>
                </div>
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-text-main mb-2">{t('booking', 'select_date')}</label>
                  <input 
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-slate-600 cursor-pointer"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-text-main mb-2">{t('booking', 'time_slot')}</label>
                  <select 
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-slate-600 cursor-pointer appearance-none"
                  >
                    <option value="" disabled>{t('booking', 'select_time')}</option>
                    <option value="09:00">09:00</option>
                    <option value="13:00">13:00</option>
                  </select>
                </div>
              </div>

              {/* Guest Counter */}
              <div>
                <label className="block text-sm font-bold text-text-main mb-3">{t('booking', 'guests')}</label>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">{t('booking', 'adults')}</span>
                    <div className="flex items-center gap-4">
                      <button onClick={() => setAdults(Math.max(0, adults - 1))} className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:text-primary hover:border-primary transition-colors cursor-pointer">-</button>
                      <span className="w-4 text-center text-text-main font-bold">{adults}</span>
                      <button onClick={() => setAdults(adults + 1)} className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:text-primary hover:border-primary transition-colors cursor-pointer">+</button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">{t('booking', 'children')}</span>
                    <div className="flex items-center gap-4">
                      <button onClick={() => setChildren(Math.max(0, children - 1))} className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:text-primary hover:border-primary transition-colors cursor-pointer">-</button>
                      <span className="w-4 text-center text-text-main font-bold">{children}</span>
                      <button onClick={() => setChildren(children + 1)} className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:text-primary hover:border-primary transition-colors cursor-pointer">+</button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Total & Submit */}
              <div className="pt-6 border-t border-slate-200 mt-8">
                <div className="flex justify-between items-center mb-6">
                  <span className="font-bold text-text-main uppercase tracking-widest text-sm">{t('booking', 'total')}</span>
                  <span className="text-2xl font-display font-bold text-text-main">€{total.toFixed(2).replace('.', ',')}</span>
                </div>
                
                {!isFormValid && (
                  <p className="text-xs text-red-400 mb-4 text-center">{t('booking', 'required_fields')}</p>
                )}

                <div className="flex flex-col gap-3">
                  <button 
                    disabled={!isFormValid}
                    className={`btn-primary w-full py-4 rounded-full font-bold text-center ${!isFormValid ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    {t('booking', 'book_now')}
                  </button>
                  <button 
                    disabled={!isFormValid}
                    className={`btn-outline w-full py-4 rounded-full font-bold text-center ${!isFormValid ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    {t('booking', 'add_to_cart')}
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
