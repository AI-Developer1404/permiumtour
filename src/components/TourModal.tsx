import React, { useState, useEffect } from 'react';
import { 
  Clock, 
  ShieldCheck, 
  CheckCircle2, 
  XCircle, 
  ChevronLeft, 
  ChevronRight,
  Headphones,
  Loader2,
  AlertTriangle,
  X,
  Phone,
  MessageSquare,
  Copy,
  Check,
  MapPin
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { TourData } from '../data/tours';
import { supabase } from '../lib/supabase';

interface TourModalProps {
  isOpen: boolean;
  onClose: () => void;
  tourData: TourData | null;
}

// Tours that are seasonal — only bookable in March–May
const SEASONAL_TOURS = ['seasonal-specials'];
// Tours with non-refundable cancellation policy
const NON_REFUNDABLE_TOURS = ['seasonal-specials'];

function generateBookingRef(): string {
  const year = new Date().getFullYear();
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 4; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return `PT-${year}-${code}`;
}

function getSeasonalDateRange(): { min: string; max: string } {
  const year = new Date().getFullYear();
  return {
    min: `${year}-03-01`,
    max: `${year}-05-31`,
  };
}

function getTodayString(): string {
  return new Date().toISOString().split('T')[0];
}

export const TourModal: React.FC<TourModalProps> = ({ isOpen, onClose, tourData }) => {
  const { t } = useLanguage();
  const [currentImg, setCurrentImg] = useState(0);

  // Booking form state
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [pickUpAddress, setPickUpAddress] = useState('');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [acceptedNonRefundable, setAcceptedNonRefundable] = useState(false);
  const [copiedRef, setCopiedRef] = useState(false);

  // Computed state
  const [isFormValid, setIsFormValid] = useState(false);
  const [total, setTotal] = useState(0);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);

  // Submit lifecycle state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [bookingRef, setBookingRef] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const isSeasonal = tourData ? SEASONAL_TOURS.includes(tourData.id) : false;
  const isNonRefundable = tourData ? NON_REFUNDABLE_TOURS.includes(tourData.id) : false;
  const seasonalRange = getSeasonalDateRange();
  const today = getTodayString();

  // Reset all state when tour changes
  useEffect(() => {
    setCurrentImg(0);
    setAdults(2);
    setDate('');
    setTime('');
    setPickUpAddress('');
    setCustomerName('');
    setCustomerEmail('');
    setCustomerPhone('');
    setNotes('');
    setAcceptedNonRefundable(false);
    setIsSuccess(false);
    setBookingRef('');
    setErrorMessage('');
    setValidationErrors([]);
    setCopiedRef(false);
  }, [tourData]);

  // Validate all fields and compute total
  useEffect(() => {
    if (!tourData) return;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const errors: string[] = [];

    if (!customerName.trim()) errors.push('Full name is required.');
    if (!customerEmail.trim() || !emailRegex.test(customerEmail)) errors.push('A valid email address is required.');
    if (!date) errors.push('Please select a date.');
    if (!time) errors.push('Please select a time slot.');
    if (adults + children < 1) errors.push('At least 1 guest is required.');
    if (isNonRefundable && !acceptedNonRefundable) errors.push('Please accept the non-refundable policy.');

    setValidationErrors(errors);
    setIsFormValid(errors.length === 0);

    setTotal(adults * tourData.priceBase + children * tourData.childPriceBase);
  }, [date, time, adults, children, customerName, customerEmail, isNonRefundable, acceptedNonRefundable, tourData]);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    if (isOpen) window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  // Prevent background scroll
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  if (!isOpen || !tourData) return null;

  const tourName = t(`tours.${tourData.id}.title`) as string;

  const handleBooking = async () => {
    if (!isFormValid) return;
    setErrorMessage('');
    setIsSubmitting(true);

    const ref = generateBookingRef();

    try {
      const { error } = await supabase.from('bookings').insert([{
        tour_name: tourName,
        booking_date: date,
        time_slot: time,
        addon: 'standard', // Legacy field, keeping standard
        adults: adults,
        children: children,
        total_price: total,
        customer_name: customerName.trim(),
        customer_email: customerEmail.trim().toLowerCase(),
        customer_phone: customerPhone.trim() || null,
        notes: `Hotel Pick-up: ${pickUpAddress || 'None specified'}\n\n${notes.trim()}`.trim() || null,
        booking_ref: ref,
        status: 'pending',
      }]);

      if (error) throw error;

      setBookingRef(ref);
      setIsSuccess(true);
    } catch (err: any) {
      console.error('Booking failed:', err);
      setErrorMessage(err.message || 'Something went wrong. Please try again or contact us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyRef = () => {
    navigator.clipboard.writeText(bookingRef);
    setCopiedRef(true);
    setTimeout(() => setCopiedRef(false), 2000);
  };

  const images = tourData.gallery;
  const nextImg = () => setCurrentImg((p) => (p + 1) % images.length);
  const prevImg = () => setCurrentImg((p) => (p - 1 + images.length) % images.length);
  const tourKey = `tours.${tourData.id}`;
  const highlights = Array.isArray(t(`${tourKey}.highlights`)) ? t(`${tourKey}.highlights`) as string[] : [];
  const included = Array.isArray(t(`${tourKey}.included`)) ? t(`${tourKey}.included`) as string[] : [];
  const excluded = Array.isArray(t(`${tourKey}.excluded`)) ? t(`${tourKey}.excluded`) as string[] : [];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-surface-dark/80 backdrop-blur-sm"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="relative w-full max-w-7xl max-h-[90vh] bg-bg rounded-[2rem] md:rounded-[3rem] shadow-2xl overflow-y-auto overflow-x-hidden border border-white/20 z-10 m-4 flex flex-col"
        >
          {/* Header */}
          <div className="sticky top-0 w-full flex justify-between items-center p-6 bg-bg/90 backdrop-blur-md border-b border-slate-200 z-50">
            <h2 className="font-display font-medium text-text-main text-lg truncate pr-4">{tourName}</h2>
            <button onClick={onClose} className="w-10 h-10 shrink-0 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-full flex items-center justify-center transition-colors cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 md:p-10 flex flex-col lg:flex-row gap-8 lg:gap-12 relative">

            {/* LEFT COLUMN */}
            <div className="w-full lg:w-2/3">

              {/* Image Carousel */}
              <div className="relative h-[300px] md:h-[450px] rounded-3xl overflow-hidden mb-10 shadow-lg group">
                <img src={images[currentImg]} alt={tourName} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" referrerPolicy="no-referrer" />
                <div className="absolute inset-x-0 bottom-0 py-4 flex justify-center gap-2 bg-gradient-to-t from-black/50 to-transparent">
                  {images.map((_, idx) => (
                    <button key={idx} onClick={(e) => { e.stopPropagation(); setCurrentImg(idx); }}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${currentImg === idx ? 'w-8 bg-primary' : 'w-4 bg-white/60'}`} />
                  ))}
                </div>
                {images.length > 1 && (
                  <>
                    <button onClick={(e) => { e.stopPropagation(); prevImg(); }} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/40 transition-colors cursor-pointer opacity-0 group-hover:opacity-100 shadow-sm">
                      <ChevronLeft className="w-6 h-6" />
                    </button>
                    <button onClick={(e) => { e.stopPropagation(); nextImg(); }} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/40 transition-colors cursor-pointer opacity-0 group-hover:opacity-100 shadow-sm">
                      <ChevronRight className="w-6 h-6" />
                    </button>
                  </>
                )}
              </div>

              <h1 className="text-3xl md:text-4xl font-display font-medium text-text-main mb-8">{tourName}</h1>

              {/* Quick Facts */}
              <div className="flex flex-wrap gap-4 md:gap-8 mb-10 pb-10 border-b border-slate-200">
                {[
                  { icon: Clock, color: 'text-primary', label: t('global.booking.duration'), val: t(`${tourKey}.duration_val`) },
                  { icon: MapPin, color: 'text-secondary', label: 'Hotel Pick-up', val: t('global.booking.free_charge') },
                  { icon: ShieldCheck, color: 'text-accent-cyan', label: t('global.booking.cancellation'), val: t(`${tourKey}.cancellation_val`) },
                ].map(({ icon: Icon, color, label, val }) => (
                  <div key={label as string} className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-2xl bg-white flex items-center justify-center ${color} shadow-sm`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-slate-500">{label as string}</p>
                      <p className="font-medium text-text-main">{val as string}</p>
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-lg text-slate-600 font-light leading-relaxed mb-10">{t(`${tourKey}.intro`)}</p>

              <h3 className="text-2xl font-display font-medium text-text-main mb-6">{t('global.booking.highlights')}</h3>
              <ul className="space-y-4 mb-10">
                {highlights.map((text, i) => (
                  <li key={i} className="flex gap-4">
                    <div className="mt-1.5 w-2 h-2 rounded-full bg-primary shrink-0" />
                    <span className="text-slate-600 font-light">{text}</span>
                  </li>
                ))}
              </ul>

              <div className="grid md:grid-cols-2 gap-6 mb-12">
                <div className="bg-white p-6 md:p-8 rounded-[2rem] border border-slate-100 shadow-sm">
                  <h4 className="font-bold text-text-main mb-6 flex items-center gap-2"><CheckCircle2 className="text-green-500 w-5 h-5" /> {t('global.booking.included')}</h4>
                  <ul className="space-y-3">{included.map((text, i) => (<li key={i} className="flex gap-3 text-slate-600 font-light text-sm"><CheckCircle2 className="w-4 h-4 text-green-500/60 mt-0.5 shrink-0" />{text}</li>))}</ul>
                </div>
                <div className="bg-white p-6 md:p-8 rounded-[2rem] border border-slate-100 shadow-sm">
                  <h4 className="font-bold text-text-main mb-6 flex items-center gap-2"><XCircle className="text-red-400 w-5 h-5" /> {t('global.booking.excluded')}</h4>
                  <ul className="space-y-3">{excluded.map((text, i) => (<li key={i} className="flex gap-3 text-slate-600 font-light text-sm"><XCircle className="w-4 h-4 text-red-300 mt-0.5 shrink-0" />{text}</li>))}</ul>
                </div>
              </div>

              <h3 className="text-2xl font-display font-medium text-text-main mb-6">{t('global.booking.meeting_point')}</h3>
              <div className="h-64 md:h-80 rounded-[2rem] bg-slate-200 overflow-hidden mb-4 relative border border-slate-200 grayscale contrast-125 hover:grayscale-0 transition-all duration-700">
                <iframe width="100%" height="100%" frameBorder="0" style={{ border: 0 }}
                  src={`https://maps.google.com/maps?saddr=${tourData.mapOrigin}&daddr=${tourData.mapDestination}&output=embed`}
                  allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Google Maps Route" />
                <div className="absolute top-4 left-4 glass-effect px-4 py-2 rounded-xl backdrop-blur-md shadow-sm pointer-events-none">
                  <p className="text-xs font-bold text-text-main">{tourData.mapOrigin.replace(/\+/g, ' ')}</p>
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest">→ {tourData.mapDestination.replace(/\+/g, ' ')}</p>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Booking Widget */}
            <div className="w-full lg:w-1/3">
              <div className="lg:sticky lg:top-8 glass-widget p-6 md:p-8 rounded-[2rem]">

                {isSuccess ? (
                  /* Success State */
                  <div className="flex flex-col items-center justify-center text-center py-8">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6 animate-bounce">
                      <CheckCircle2 className="w-10 h-10 text-green-500" />
                    </div>
                    <h3 className="text-2xl font-display font-medium text-text-main mb-2">{t('global.booking.success_title')}</h3>
                    <p className="text-slate-500 text-sm mb-6 font-light">
                      {t('global.booking.success_message')
                        .replace('{name}', customerName)
                        .replace('{email}', customerEmail)}
                    </p>

                    {/* Booking Reference */}
                    <div className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 mb-6">
                      <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">{t('global.booking.ref_label')}</p>
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-2xl font-display font-bold text-primary tracking-wider">{bookingRef}</span>
                        <button onClick={handleCopyRef} className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:text-primary hover:border-primary transition-colors cursor-pointer shadow-sm">
                          {copiedRef ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                        </button>
                      </div>
                      <p className="text-xs text-slate-400 mt-1">{t('global.booking.ref_save')}</p>
                    </div>

                    {/* Booking Summary */}
                    <div className="w-full text-sm text-left space-y-2 mb-8 bg-white rounded-2xl border border-slate-100 p-4">
                      <div className="flex justify-between"><span className="text-slate-400">Tour</span><span className="font-medium text-text-main truncate ml-4 text-right">{tourName}</span></div>
                      <div className="flex justify-between"><span className="text-slate-400">Date</span><span className="font-medium text-text-main">{date}</span></div>
                      <div className="flex justify-between"><span className="text-slate-400">Time</span><span className="font-medium text-text-main">{time}</span></div>
                      <div className="flex justify-between"><span className="text-slate-400">Guests</span><span className="font-medium text-text-main">{adults} adults{children > 0 ? `, ${children} children` : ''}</span></div>
                      <div className="flex justify-between"><span className="text-slate-400">Add-on</span><span className="font-medium text-text-main capitalize">Hotel Pick-up Included</span></div>
                      <div className="flex justify-between pt-2 border-t border-slate-100"><span className="font-bold text-text-main">{t('global.booking.total')}</span><span className="font-bold text-primary">€{total.toFixed(2).replace('.', ',')}</span></div>
                    </div>

                    <button onClick={onClose} className="btn-primary w-full py-4 rounded-full font-bold">{t('global.booking.back_to_site')}</button>
                  </div>
                ) : (
                  /* Booking Form */
                  <>
                    <p className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-1">{t('global.booking.from')}</p>
                    <div className="flex items-end gap-2 mb-6">
                      <span className="text-4xl font-display font-bold text-text-main">€{tourData.priceBase.toFixed(2).replace('.', ',')}</span>
                      <span className="mb-1 text-slate-500 font-light">p.p.</span>
                    </div>

                    {/* Non-refundable warning banner */}
                    {isNonRefundable && (
                      <div className="flex gap-3 bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-6">
                        <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                        <p className="text-sm text-amber-700 font-medium">This tour is <strong>non-refundable</strong>. No cancellations or changes after booking.</p>
                      </div>
                    )}

                    <div className="space-y-5">
                      {/* Name & Email */}
                      <div>
                        <label className="block text-sm font-bold text-text-main mb-2">{t('global.booking.full_name')} <span className="text-red-400">{t('global.booking.required')}</span></label>
                        <input type="text" value={customerName} onChange={(e) => setCustomerName(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl text-sm text-slate-700 glass-input"
                          placeholder="Jane Doe" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-text-main mb-2">{t('global.booking.email_address')} <span className="text-red-400">{t('global.booking.required')}</span></label>
                        <input type="email" value={customerEmail} onChange={(e) => setCustomerEmail(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl text-sm text-slate-700 glass-input"
                          placeholder="jane@example.com" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-text-main mb-2">
                          <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" /> {t('global.booking.phone_number')} <span className="text-slate-400 font-normal text-xs">{t('global.booking.optional')}</span></span>
                        </label>
                        <input type="tel" value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl text-sm text-slate-700 glass-input"
                          placeholder="+31 6 12345678" />
                      </div>

                      {/* Hotel Pick-up */}
                      <div>
                        <label className="block text-sm font-bold text-text-main mb-2">
                          <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> {t('pages.about.pickup_title')} <span className="text-slate-400 font-normal text-xs">{t('global.booking.optional')}</span></span>
                        </label>
                        <input type="text" value={pickUpAddress} onChange={(e) => setPickUpAddress(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl text-sm text-slate-700 glass-input"
                          placeholder={t('pages.about.pickup_placeholder') as string} />
                        <p className="text-[10px] text-slate-400 mt-2 font-light">We can pick you up from any location in Amsterdam Central.</p>
                      </div>

                      {/* Date & Time */}
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-bold text-text-main mb-2">{t('global.booking.select_date')} <span className="text-red-400">{t('global.booking.required')}</span></label>
                          <input type="date" value={date} onChange={(e) => setDate(e.target.value)}
                            min={isSeasonal ? seasonalRange.min : today}
                            max={isSeasonal ? seasonalRange.max : undefined}
                            className="w-full px-4 py-3 rounded-xl text-sm text-slate-600 cursor-pointer glass-input" />
                          {isSeasonal && <p className="text-[10px] text-amber-600 mt-1">March 1 – May 31 only</p>}
                        </div>
                        <div>
                          <label className="block text-sm font-bold text-text-main mb-2">{t('global.booking.time_slot')} <span className="text-red-400">{t('global.booking.required')}</span></label>
                          <select value={time} onChange={(e) => setTime(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl text-sm text-slate-600 cursor-pointer glass-input appearance-none">
                            <option value="" disabled>{t('global.booking.select_time')}</option>
                            {['09:00', '11:00', '13:00', '15:00'].map((slot) => (
                              <option key={slot} value={slot}>{slot}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Guests */}
                      <div>
                        <label className="block text-sm font-bold text-text-main mb-3">{t('global.booking.guests')} <span className="text-red-400">{t('global.booking.required')}</span></label>
                        <div className="space-y-4">
                          {[
                            { label: t('global.booking.adults') as string, value: adults, setter: setAdults, min: 0 },
                            { label: t('global.booking.children') as string, value: children, setter: setChildren, min: 0 },
                          ].map(({ label, value, setter, min }) => (
                            <div key={label} className="flex items-center justify-between">
                              <span className="text-sm font-medium text-slate-700">{label}</span>
                              <div className="flex items-center gap-3">
                                <button onClick={() => setter(Math.max(min, value - 1))} className="w-8 h-8 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:text-primary hover:border-primary transition-colors shadow-sm cursor-pointer">-</button>
                                <span className="w-6 text-center text-text-main font-bold">{value}</span>
                                <button onClick={() => setter(value + 1)} className="w-8 h-8 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:text-primary hover:border-primary transition-colors shadow-sm cursor-pointer">+</button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Notes */}
                      <div>
                        <label className="block text-sm font-bold text-text-main mb-2">
                          <span className="flex items-center gap-1.5"><MessageSquare className="w-3.5 h-3.5" /> {t('global.booking.special_requests')} <span className="text-slate-400 font-normal text-xs">{t('global.booking.optional')}</span></span>
                        </label>
                        <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2}
                          className="w-full px-4 py-3 rounded-xl text-sm text-slate-700 glass-input resize-none"
                          placeholder="Dietary requirements, accessibility needs, birthdays..." />
                      </div>

                      {/* Non-refundable acceptance */}
                      {isNonRefundable && (
                        <label className="flex items-start gap-3 cursor-pointer group">
                          <input type="checkbox" checked={acceptedNonRefundable} onChange={(e) => setAcceptedNonRefundable(e.target.checked)}
                            className="mt-1 w-4 h-4 accent-primary cursor-pointer shrink-0" />
                          <span className="text-sm text-slate-600 group-hover:text-slate-800 transition-colors">
                            I understand this booking is <strong>non-refundable</strong> and no changes can be made after confirmation.
                          </span>
                        </label>
                      )}

                      {/* Total & Submit */}
                      <div className="pt-5 border-t border-white/60">
                        <div className="flex justify-between items-center mb-5 bg-white/40 backdrop-blur-sm rounded-2xl px-5 py-4 border border-white/60">
                          <span className="font-bold text-slate-500 uppercase tracking-[0.15em] text-xs">{t('global.booking.total')}</span>
                          <span className="text-2xl font-display font-bold text-text-main">€{total.toFixed(2).replace('.', ',')}</span>
                        </div>

                        {errorMessage && (
                          <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-xl mb-4 border border-red-200 text-center">
                            {errorMessage}
                          </div>
                        )}

                        <button
                          disabled={!isFormValid || isSubmitting}
                          onClick={handleBooking}
                          className={`btn-primary w-full py-4 rounded-full font-bold flex items-center justify-center gap-2 mb-3 ${(!isFormValid || isSubmitting) ? 'opacity-50 cursor-not-allowed hover:-translate-y-0 hover:shadow-none' : ''}`}
                        >
                          {isSubmitting ? <><Loader2 className="w-5 h-5 animate-spin" /> {t('global.booking.processing')}</> : t('global.booking.book_now')}
                        </button>

                        {/* Validation hint */}
                        {!isFormValid && validationErrors.length > 0 && (
                          <p className="text-xs text-slate-400 text-center">
                            {validationErrors[0]}
                          </p>
                        )}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
