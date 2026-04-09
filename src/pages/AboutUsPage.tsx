import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, Shield, Users, Star, Zap, Award, Check } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

// ── Counter ─────────────────────────────────────────────────────────────────
const Counter = ({ value, suffix, decimals = 0 }: { value: number; suffix: string; decimals?: number }) => {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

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
    }, { threshold: 0.3 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [value, decimals]);

  return (
    <div ref={ref} className="text-4xl md:text-5xl font-display font-bold text-text-main tracking-tight">
      {decimals > 0 ? display.toFixed(decimals) : Math.round(display)}{suffix}
    </div>
  );
};

// ── Team Member ──────────────────────────────────────────────────────────────
const TeamMember = ({
  name,
  role,
  bio,
  initial,
  delay,
}: {
  name: string;
  role: string;
  bio: string;
  initial: string;
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.8, delay: delay || 0, ease: [0.16, 1, 0.3, 1] }}
    className="p-8 rounded-[2.5rem] flex flex-col gap-5 group cursor-default h-full"
    style={{
      background: 'rgba(255,255,255,0.45)',
      border: '1px solid rgba(255,255,255,0.7)',
      backdropFilter: 'blur(30px)',
      boxShadow: '0 8px 32px rgba(14,165,233,0.06)'
    }}
  >
    <div
      className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-display font-bold text-white shrink-0 shadow-lg"
      style={{ background: 'linear-gradient(135deg, #0EA5E9 0%, #38BDF8 100%)' }}
    >
      {initial}
    </div>
    <div>
      <p className="font-display font-medium text-text-main text-xl leading-tight">{name}</p>
      <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-primary/70 mt-1.5">{role}</p>
    </div>
    <p className="text-slate-500 font-light text-sm leading-relaxed">{bio}</p>
    <div className="mt-auto pt-4">
      <div className="h-px bg-gradient-to-r from-primary/20 via-transparent to-transparent group-hover:from-primary/50 transition-all duration-500" />
    </div>
  </motion.div>
);

// ── Main Page ─────────────────────────────────────────────────────────────────
export const AboutUsPage = () => {
  const { t } = useLanguage();
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen bg-aurora grain-overlay">
      {/* ── Hero ─────────────────────────────────────────── */}
      <div className="relative pt-44 pb-32 px-6 overflow-hidden">
        {/* Editorial ghost number background */}
        <div className="absolute top-20 right-[-5%] ghost-number-light select-none">
          ABOUT
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <span className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full text-[10px] font-bold tracking-[0.35em] uppercase text-primary/70 border border-primary/20 luminous-badge-light">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              {t('pages.about.hero_badge') as string}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-medium text-text-main leading-none mb-10"
            style={{ fontSize: 'clamp(4rem, 10vw, 9rem)', letterSpacing: '-0.04em' }}
          >
            {t('pages.about.hero_title') as string}
            <span className="italic text-primary">
              {t('pages.about.hero_title_italic') as string}
            </span>
          </motion.h1>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'left' }}
            className="rule-gold mb-12 block opacity-30"
          />

          <div className="grid lg:grid-cols-2 gap-12">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="text-slate-500 font-light text-xl leading-relaxed max-w-xl"
            >
              {t('pages.about.hero_desc') as string}
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="hidden lg:flex flex-col justify-end"
            >
              <div className="flex items-center gap-4 text-xs font-bold tracking-widest text-[#CA8A04] uppercase">
                <Shield className="w-4 h-4" />
                Guaranteed Premium Service / Hotel Pick-up
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ── Stats Row ────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 mb-32">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-px rounded-[3rem] overflow-hidden shadow-xl"
          style={{ background: 'rgba(14,165,233,0.1)', border: '1px solid rgba(255,255,255,0.8)' }}
        >
          {[
            { label: t('pages.about.stats_guests'), value: 1200, suffix: '+' },
            { label: t('pages.about.stats_rating'), value: 4.9, suffix: '★', decimals: 1 },
            { label: t('pages.about.stats_tours'), value: 3, suffix: '' },
            { label: t('pages.about.stats_group'), value: 16, suffix: '' },
          ].map((s, i) => (
            <div
              key={i}
              className="flex flex-col items-center justify-center gap-3 py-14 px-6 text-center"
              style={{ background: 'rgba(255,255,255,0.65)', backdropFilter: 'blur(10px)' }}
            >
              <Counter value={s.value} suffix={s.suffix} decimals={s.decimals} />
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">{s.label as string}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* ── Mission Split ────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 mb-32">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[3.5rem] overflow-hidden relative shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1549468057-5bfa22778a48?auto=format&fit=crop&q=80&w=1000"
                alt="Our Team"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />

              {/* Floating glass badge */}
              <div className="absolute bottom-10 left-10 right-10 p-8 rounded-3xl glass-panel-light backdrop-blur-2xl border border-white/40 shadow-2xl">
                <p className="text-[11px] font-bold tracking-[0.4em] uppercase text-primary mb-3">
                  {t('pages.about.mission_badge') as string}
                </p>
                <p className="text-slate-800 text-lg font-display italic leading-tight">
                  "{t('pages.about.mission_desc') as string}"
                </p>
              </div>
            </div>

            {/* Floating accent card */}
            <div
              className="absolute -top-8 -right-8 w-32 h-32 rounded-3xl flex flex-col items-center justify-center gap-1 shadow-2xl animate-float"
              style={{
                background: 'linear-gradient(135deg, #0EA5E9 0%, #38BDF8 100%)',
              }}
            >
              <Award className="w-10 h-10 text-white" />
              <p className="text-[10px] font-bold text-white tracking-widest uppercase text-center leading-tight">
                Top<br />Rated
              </p>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-[11px] font-bold tracking-[0.4em] uppercase text-primary/60 block mb-8">
              Why We Exist
            </span>
            <h2
              className="font-display font-medium text-text-main leading-[1.1] mb-8"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', letterSpacing: '-0.02em' }}
            >
              {t('pages.about.mission_title') as string}
              <span className="italic text-[#CA8A04]">{t('pages.about.mission_title_italic') as string}</span>
            </h2>
            <div className="rule-gold mb-10 block opacity-20" />

            <div className="space-y-6 mb-12">
              <p className="text-slate-500 font-light leading-relaxed text-lg">
                {t('pages.about.mission_p1') as string}
              </p>
              <p className="text-slate-500 font-light leading-relaxed text-lg">
                {t('pages.about.mission_p2') as string}
              </p>
            </div>

            {/* Feature pills */}
            <div className="flex flex-wrap gap-4 mb-12">
              {[
                { icon: Shield, label: t('pages.about.features_guides') },
                { icon: Users, label: t('pages.about.features_groups') },
                { icon: Zap, label: t('pages.about.features_comfort') },
                { icon: Star, label: t('pages.about.features_rating') },
              ].map(({ icon: Icon, label }, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider text-slate-600 glass-panel border border-white/60 shadow-sm"
                >
                  <Icon className="w-4 h-4 text-primary" />
                  {label as string}
                </div>
              ))}
            </div>

            {/* Timeline milestones */}
            <div className="space-y-6">
              {(t('pages.about.milestones') as any[]).map((m, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className="flex flex-col items-center gap-2 shrink-0">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-[11px] font-bold text-primary shrink-0 transition-all duration-300 group-hover:scale-110"
                      style={{ background: 'rgba(14,165,233,0.08)', border: '1px solid rgba(14,165,233,0.2)' }}
                    >
                      {m.year.slice(2)}
                    </div>
                    {i < 2 && <div className="w-px flex-1 bg-slate-200" />}
                  </div>
                  <div className="pb-8">
                    <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-primary/50 mb-1">{m.year}</p>
                    <h4 className="text-text-main font-display text-lg mb-2 group-hover:text-primary transition-colors">{m.title}</h4>
                    <p className="text-slate-400 text-sm font-light leading-relaxed">{m.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Hotel Pickup Banner (New Highlight) ────────────── */}
      <div className="max-w-7xl mx-auto px-6 mb-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-[3.5rem] overflow-hidden p-12 md:p-20 text-center shadow-2xl border border-white/60"
          style={{ background: 'linear-gradient(135deg, #0C4A6E 0%, #082F49 100%)' }}
        >
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/10 text-[10px] font-bold tracking-[0.4em] uppercase text-sky-400 mb-8">
              The Premium Difference
            </span>
            <h3 className="text-3xl md:text-5xl font-display font-medium text-white mb-8 leading-tight">
              Complimentary <span className="italic text-sky-400">Hotel Pick-up</span> Included
            </h3>
            <p className="text-white/50 font-light text-lg mb-10 leading-relaxed">
              Why wander through the city at dawn? We collect you directly from your doorstep, 
              ensuring your luxury experience starts the moment you leave your hotel.
            </p>
            <div className="flex flex-wrap justify-center gap-8">
              {[
                { label: 'Door-to-door', desc: 'No complex meeting points' },
                { label: 'Punctual', desc: 'Real-time arrival tracking' },
                { label: 'Flexible', desc: 'Any central Amsterdam stay' }
              ].map((item, i) => (
                <div key={i} className="text-center">
                  <p className="text-white font-display text-xl mb-1">{item.label}</p>
                  <p className="text-white/30 text-xs font-light">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* ── Team ─────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 mb-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-[11px] font-bold tracking-[0.4em] uppercase text-primary/60 block mb-6">{t('pages.about.team_badge') as string}</span>
          <h2
            className="font-display font-medium text-text-main"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', letterSpacing: '-0.03em' }}
          >
            {t('pages.about.team_title') as string}
            <span className="italic text-primary">{t('pages.about.team_title_italic') as string}</span>
          </h2>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-8">
          {(t('pages.about.team_members') as any[]).map((m, i) => (
            <TeamMember key={m.name} {...m} initial={m.name.charAt(0)} delay={i * 0.1} />
          ))}
        </div>
      </div>

      {/* ── Contact ──────────────────────────────────────── */}
      <div id="contact" className="max-w-7xl mx-auto px-6 pb-40">
        <div
          className="rounded-[3.5rem] overflow-hidden p-8 md:p-20 grid lg:grid-cols-5 gap-16 relative shadow-2xl"
          style={{
            background: 'rgba(255,255,255,0.75)',
            border: '1px solid rgba(255,255,255,0.9)',
            backdropFilter: 'blur(40px)',
          }}
        >
          {/* Contact info */}
          <div className="lg:col-span-2">
            <span className="text-[11px] font-bold tracking-[0.4em] uppercase text-primary/60 block mb-8">
              {t('pages.about.contact_badge') as string}
            </span>
            <h2
              className="font-display font-medium text-text-main leading-tight mb-8"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)', letterSpacing: '-0.02em' }}
            >
              {t('pages.about.contact_title') as string}
              <span className="italic text-primary">{t('pages.about.contact_title_italic') as string}</span>
            </h2>
            <p className="text-slate-500 font-light mb-12 text-lg leading-relaxed">
              {t('pages.about.contact_desc') as string}
            </p>

            <div className="space-y-8">
              {[
                { icon: Phone, label: t('pages.about.contact_phone'), value: '+31 (0) 20 123 4567' },
                { icon: Mail, label: t('pages.about.contact_email'), value: 'hello@premiumtours.nl' },
                { icon: MapPin, label: t('pages.about.contact_office'), value: 'Amsterdam Centraal, 1012 AB' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label as string} className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 bg-primary/5 border border-primary/15 shadow-sm">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-slate-400 mb-1">{label as string}</p>
                    <p className="text-text-main text-lg font-medium">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center gap-6 text-center py-20 bg-white/40 rounded-[2.5rem] border border-white"
              >
                <div className="w-20 h-20 rounded-full flex items-center justify-center bg-primary/5 border border-primary/20">
                  <Check className="w-10 h-10 text-primary" />
                </div>
                <div>
                  <h3 className="text-text-main text-3xl font-display font-medium mb-3">
                    {t('pages.about.contact_success_title') as string}
                  </h3>
                  <p className="text-slate-500 font-light text-lg">
                    {t('pages.about.contact_success_desc') as string}
                  </p>
                </div>
              </motion.div>
            ) : (
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid md:grid-cols-2 gap-6">
                  {[
                    { key: 'name', label: t('pages.about.contact_form_name'), placeholder: t('pages.about.contact_form_name_placeholder'), type: 'text' },
                    { key: 'email', label: t('pages.about.contact_form_email'), placeholder: t('pages.about.contact_form_email_placeholder'), type: 'email' }
                  ].map((field) => (
                    <div key={field.key} className="space-y-3">
                      <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 ml-2">{field.label as string}</label>
                      <input
                        type={field.type}
                        placeholder={field.placeholder as string}
                        className="w-full px-6 py-4 rounded-2xl text-text-main text-sm font-light placeholder:text-slate-300 outline-none transition-all duration-300 glass-input"
                        onChange={(e) =>
                          setFormState((prev) => ({
                            ...prev,
                            [field.key]: e.target.value,
                          }))
                        }
                        required
                      />
                    </div>
                  ))}
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 ml-2">
                    {t('pages.about.contact_form_message') as string}
                  </label>
                  <textarea
                    rows={6}
                    placeholder={t('pages.about.contact_form_message_placeholder') as string}
                    className="w-full px-6 py-4 rounded-2xl text-text-main text-sm font-light placeholder:text-slate-300 outline-none resize-none transition-all duration-300 glass-input"
                    onChange={(e) => setFormState((prev) => ({ ...prev, message: e.target.value }))}
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="btn-primary w-full py-5 rounded-2xl font-bold flex items-center justify-center gap-4 text-lg"
                >
                  {t('pages.about.contact_form_submit') as string}
                  <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
