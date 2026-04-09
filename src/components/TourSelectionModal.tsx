import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowRight, Star, Clock, Users } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { TOURS, TourData } from '../data/tours';

interface TourSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (tour: TourData) => void;
}

export const TourSelectionModal: React.FC<TourSelectionModalProps> = ({ isOpen, onClose, onSelect }) => {
  const { t } = useLanguage();

  if (!isOpen) return null;

  return (
    <AnimatePresence mode="wait">
      <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/95 backdrop-blur-xl"
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 30 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-5xl bg-[#082F49]/40 rounded-[3rem] border border-white/10 shadow-2xl overflow-hidden backdrop-blur-md"
        >
          {/* Header */}
          <div className="flex justify-between items-center p-8 md:p-12 pb-6">
            <div>
              <span className="text-[11px] font-bold tracking-[0.3em] uppercase text-sky-400/70 block mb-2">
                {t('global.selection_modal.badge') as string}
              </span>
              <h2 className="text-3xl md:text-5xl font-display font-medium text-white leading-tight">
                {t('global.selection_modal.title') as string} <span className="italic text-sky-400">{t('global.selection_modal.title_italic') as string}</span>
              </h2>
            </div>
            <button 
              onClick={onClose}
              className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-colors cursor-pointer group"
            >
              <X className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
            </button>
          </div>

          <div className="p-8 md:p-12 pt-0 grid md:grid-cols-3 gap-6">
            {TOURS.map((tour, idx) => {
              const tourKey = `tours.${tour.id}`;
              return (
                <motion.div
                  key={tour.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.1 * idx, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => onSelect(tour)}
                  className="group relative cursor-pointer"
                >
                  <div className="relative aspect-[3/4] rounded-3xl overflow-hidden bg-[#082F49] border border-white/5 transition-all duration-500 group-hover:border-sky-400/50 group-hover:shadow-[0_0_40px_rgba(14,165,233,0.25)]">
                    {/* Background Image */}
                    <img 
                      src={tour.gallery[0]} 
                      alt="" 
                      className="absolute inset-0 w-full h-full object-cover opacity-60 transition-transform duration-1000 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#082F49] via-[#082F49]/40 to-transparent" />
                    
                    {/* Content */}
                    <div className="absolute inset-0 p-6 flex flex-col justify-end">
                      <div className="mb-4">
                        <span className="inline-block px-3 py-1 rounded-full bg-sky-400/20 border border-sky-400/30 text-[9px] font-bold text-sky-400 tracking-widest uppercase mb-3">
                          {t(`${tourKey}.tag`) as string}
                        </span>
                        <h3 className="text-xl md:text-2xl font-display font-medium text-white mb-2 leading-tight">
                          {t(`${tourKey}.title`) as string}
                        </h3>
                        <p className="text-white/40 text-[11px] font-light line-clamp-2 leading-relaxed">
                          {t(`${tourKey}.description`) as string}
                        </p>
                      </div>
                      
                      {/* Stats */}
                      <div className="flex items-center gap-4 mb-6">
                        <div className="flex items-center gap-1.5 text-[10px] font-medium text-white/50">
                          <Clock className="w-3 h-3 text-sky-400" />
                          {t(`${tourKey}.duration_val`) as string}
                        </div>
                        <div className="flex items-center gap-1.5 text-[10px] font-medium text-white/50">
                          <Users className="w-3 h-3 text-sky-400" />
                          8-16 {t('global.selection_modal.guests_suffix') as string}
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-white/5">
                        <div className="text-white">
                          <span className="text-[10px] text-white/30 uppercase tracking-widest block mb-0.5">{t('global.booking.from') as string}</span>
                          <span className="text-lg font-display font-medium leading-none">€{tour.priceBase.toFixed(2).replace('.', ',')}</span>
                        </div>
                        <div className="w-11 h-11 rounded-full bg-sky-400 flex items-center justify-center text-slate-900 opacity-0 -translate-x-4 transition-all duration-500 ease-out group-hover:opacity-100 group-hover:translate-x-0">
                          <ArrowRight className="w-5 h-5" />
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="p-12 py-8 bg-white/5 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <div className="flex -space-x-3">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-[#082F49] overflow-hidden grayscale hover:grayscale-0 transition-all duration-500">
                    <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <div className="text-sm">
                <div className="flex items-center gap-1 mb-0.5">
                  {[1, 2, 3, 4, 5].map(i => (
                    <Star key={i} className="w-3 h-3 fill-sky-400 text-sky-400" />
                  ))}
                  <span className="text-white font-medium ml-1">4.9/5</span>
                </div>
                <p className="text-white/40 text-[10px] font-medium uppercase tracking-wider">{t('global.selection_modal.trust_badge') as string}</p>
              </div>
            </div>
            
            <p className="text-white/30 text-[9px] font-black tracking-[0.2em] uppercase text-center md:text-right leading-relaxed whitespace-pre-line">
              {t('global.selection_modal.footer_notice') as string}
            </p>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
