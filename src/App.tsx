/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  MapPin, 
  Clock, 
  Users, 
  ChevronRight, 
  Globe, 
  Star, 
  Instagram, 
  Facebook, 
  Twitter,
  Menu,
  X,
  ArrowRight,
  ShieldCheck,
  Zap,
  Coffee
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---

interface Tour {
  id: string;
  title: string;
  description: string;
  duration: string;
  price: string;
  image: string;
  tag?: string;
}

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState('EN');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const languages = ['NL', 'EN', 'ES', 'FR', 'DE'];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'py-4 glass-effect shadow-sm' : 'py-6 bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-surface-dark rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(0,240,255,0.3)]">
            <span className="text-white font-bold text-xl">P</span>
          </div>
          <span className={`font-display font-bold text-xl tracking-tight ${isScrolled ? 'text-surface-dark' : 'text-white'}`}>
            PREMIUM <span className="font-light">TOURS</span>
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {['Tours', 'Why Us', 'Routes', 'Reviews'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace(' ', '-')}`}
              className={`text-sm font-medium transition-colors hover:text-accent-cyan ${isScrolled ? 'text-slate-600' : 'text-white/90'}`}
            >
              {item}
            </a>
          ))}
          
          <div className="relative group">
            <button className={`flex items-center gap-1 text-sm font-medium ${isScrolled ? 'text-neutral-900' : 'text-white'}`}>
              <Globe className="w-4 h-4" />
              {currentLang}
            </button>
            <div className="absolute top-full right-0 mt-2 w-20 glass-effect rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 overflow-hidden">
              {languages.map((lang) => (
                <button 
                  key={lang}
                  onClick={() => setCurrentLang(lang)}
                  className="w-full px-4 py-2 text-xs text-left hover:bg-neutral-100 transition-colors"
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>

          <button className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${isScrolled ? 'btn-futuristic' : 'bg-white text-surface-dark hover:bg-slate-100 shadow-[0_0_15px_rgba(255,255,255,0.3)]'}`}>
            Book Now
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className={isScrolled ? 'text-neutral-900' : 'text-white'} /> : <Menu className={isScrolled ? 'text-neutral-900' : 'text-white'} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-t border-neutral-100 p-6 flex flex-col gap-4 md:hidden shadow-2xl"
          >
            {['Tours', 'Why Us', 'Routes', 'Reviews'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="text-lg font-medium text-neutral-900"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <div className="flex gap-4 pt-4 border-t border-neutral-100">
              {languages.map((lang) => (
                <button 
                  key={lang}
                  onClick={() => setCurrentLang(lang)}
                  className={`text-sm font-bold ${currentLang === lang ? 'text-gold' : 'text-neutral-400'}`}
                >
                  {lang}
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
  return (
    <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?auto=format&fit=crop&q=80&w=2000" 
          alt="Amsterdam Canal" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-surface-dark/80 via-surface-dark/40 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl animate-float"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-accent-cyan text-xs font-bold tracking-widest uppercase mb-6 shadow-[0_0_15px_rgba(0,240,255,0.2)]">
            Next-Gen Travel Experience
          </span>
          <h1 className="text-5xl md:text-7xl font-display font-bold text-white leading-tight mb-6 drop-shadow-lg">
            Escape the crowded buses. <br />
            <span className="text-gradient-vibrant bg-white/5 px-2 rounded-lg inline-block mt-2 backdrop-blur-sm border border-white/10">Experience the real Netherlands.</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 font-light leading-relaxed mb-10 max-w-2xl drop-shadow-md">
            Premium Small-Group Tours (8-16 guests) offering unmatched comfort, flexibility, and personal service directly from Amsterdam.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="btn-futuristic px-8 py-4 rounded-full font-bold flex items-center justify-center gap-2 group">
              Explore Our Tours
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full font-bold hover:bg-white/20 transition-all duration-300">
              Custom Private Tours
            </button>
          </div>
        </motion.div>
      </div>

      {/* Floating Stats */}
      <div className="absolute bottom-12 left-0 right-0 z-10 hidden lg:block">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-12 text-white/60">
            <div>
              <p className="text-3xl font-bold text-white">8-16</p>
              <p className="text-xs uppercase tracking-widest">Guests Max</p>
            </div>
            <div className="w-px h-12 bg-white/20" />
            <div>
              <p className="text-3xl font-bold text-white">100%</p>
              <p className="text-xs uppercase tracking-widest">Personal Service</p>
            </div>
            <div className="w-px h-12 bg-white/20" />
            <div>
              <p className="text-3xl font-bold text-white">4.9/5</p>
              <p className="text-xs uppercase tracking-widest">Guest Rating</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ValueProp = () => {
  const props = [
    {
      icon: <Users className="w-6 h-6" />,
      title: "Intimate Groups",
      desc: "Limited to 8-16 guests. No crowded buses, just a shared journey with like-minded travelers."
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Premium Comfort",
      desc: "Travel in spacious, modern 8-16 passenger coaches with comfortable seating, climate control, and large windows for sightseeing."
    },
    {
      icon: <Coffee className="w-6 h-6" />,
      title: "Tailored Service",
      desc: "Flexible itineraries and a welcoming atmosphere from our expert local guides who share the real stories of the Netherlands."
    }
  ];

  return (
    <section id="why-us" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-accent-cyan tracking-widest uppercase mb-4">Why Choose Us</h2>
          <p className="text-4xl font-display font-bold text-surface-dark mb-6">The difference is in the details.</p>
          <p className="text-lg text-slate-600 font-light">We believe travel should be personal. Our small-group approach allows us to visit places large buses can't reach, providing a truly authentic Dutch experience.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {props.map((prop, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="p-8 rounded-3xl glass-effect hover:shadow-xl hover:shadow-accent-blue/10 transition-all duration-500 group"
            >
              <div className={`w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 ${idx === 0 ? 'text-accent-cyan shadow-[0_0_15px_rgba(0,240,255,0.2)]' : idx === 1 ? 'text-accent-blue shadow-[0_0_15px_rgba(0,87,255,0.2)]' : 'text-accent-purple shadow-[0_0_15px_rgba(138,43,226,0.2)]'}`}>
                {prop.icon}
              </div>
              <h3 className="text-xl font-bold text-surface-dark mb-4">{prop.title}</h3>
              <p className="text-slate-600 leading-relaxed font-light">{prop.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const TourCard: React.FC<{ tour: Tour; className?: string }> = ({ tour, className = "" }) => {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className={`group relative rounded-[2rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-white/40 bg-white/20 ${className}`}
    >
      <img 
        src={tour.image} 
        alt={tour.title} 
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500" />
      
      {tour.tag && (
        <div className="absolute top-6 left-6 glass-effect text-surface-dark text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-full shadow-[0_0_15px_rgba(255,255,255,0.5)]">
          {tour.tag}
        </div>
      )}

      <div className="absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6 md:right-6">
        <div className="glass-effect rounded-2xl p-6 text-surface-dark transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
          <div className="flex items-center gap-4 text-xs font-medium mb-3 text-slate-600">
            <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-accent-blue" /> {tour.duration}</span>
            <span className="flex items-center gap-1"><Users className="w-3 h-3 text-accent-cyan" /> 8-16 Guests</span>
          </div>
          <h3 className="text-2xl font-display font-bold mb-2">{tour.title}</h3>
          <p className="text-sm text-slate-600 font-light line-clamp-2 mb-5">{tour.description}</p>
          
          <div className="flex items-center justify-between pt-4 border-t border-slate-200/50">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-slate-500">Starting from</p>
              <p className="text-xl font-bold text-surface-dark">{tour.price}</p>
            </div>
            <button className="w-12 h-12 rounded-full btn-futuristic flex items-center justify-center">
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Tours = () => {
  const tours: Tour[] = [
    {
      id: '1',
      title: "The Dutch Classics",
      description: "Zaanse Schans, Edam, Volendam & Marken. Windmills, cheese, and traditional fishing villages.",
      duration: "6.5h",
      price: "€49,50 p.p.",
      image: "https://images.unsplash.com/photo-1549082984-1323b94df9a6?auto=format&fit=crop&q=80&w=800",
      tag: "Most Popular"
    },
    {
      id: '2',
      title: "Castles & History",
      description: "Muiderslot & Kasteel de Haar. Step back in time with a visit to the most beautiful Dutch castles.",
      duration: "6h",
      price: "€99,50 p.p.",
      image: "https://images.unsplash.com/photo-1590059393144-884639735d4d?auto=format&fit=crop&q=80&w=800",
      tag: "All-Inclusive"
    },
    {
      id: '3',
      title: "Seasonal Specials",
      description: "Keukenhof & Tulip Fields. A vibrant explosion of color in the world's most beautiful spring garden.",
      duration: "5h",
      price: "From €65,00",
      image: "https://images.unsplash.com/photo-1526346698789-22fd84314424?auto=format&fit=crop&q=80&w=800",
      tag: "March - May"
    },
    {
      id: '4',
      title: "Custom Private Tours",
      description: "Fully tailored experiences on request. Comfortable pick-up, private guide, and a welcoming journey designed just for your group.",
      duration: "Flexible",
      price: "On Request",
      image: "https://images.unsplash.com/photo-1506012733851-bb9785ba5474?auto=format&fit=crop&q=80&w=800",
      tag: "Exclusive"
    }
  ];

  return (
    <section id="tours" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold text-accent-cyan tracking-widest uppercase mb-4">Our Experiences</h2>
            <p className="text-4xl font-display font-bold text-surface-dark">Curated journeys for the <span className="text-gradient-vibrant">modern traveler.</span></p>
          </div>
          <button className="text-sm font-bold flex items-center gap-2 hover:text-accent-blue transition-colors">
            View All Packages <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[400px] md:auto-rows-[450px]">
          <TourCard tour={tours[0]} className="md:col-span-2 md:row-span-2" />
          <TourCard tour={tours[1]} className="md:col-span-1" />
          <TourCard tour={tours[2]} className="md:col-span-1" />
          <TourCard tour={tours[3]} className="md:col-span-3" />
        </div>
      </div>
    </section>
  );
};

const MapSection = () => {
  return (
    <section id="routes" className="py-24 relative glass-effect border-y border-white/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-sm font-bold text-accent-purple tracking-widest uppercase mb-4">Interactive Routes</h2>
            <p className="text-4xl font-display font-bold text-surface-dark mb-6">Map out your <br /><span className="text-gradient-vibrant">next adventure.</span></p>
            <p className="text-lg text-slate-600 font-light mb-8">
              Visualize your journey from the heart of Amsterdam to the historic windmills of Zaanse Schans and the charming streets of Edam. Our routes are optimized for scenery and comfort.
            </p>
            
            <div className="space-y-6">
              {[
                { step: "01", title: "Amsterdam Centraal", desc: "Convenient, welcoming pick-up at our designated central meeting point." },
                { step: "02", title: "Zaanse Schans", desc: "Historic windmills and traditional crafts." },
                { step: "03", title: "Edam", desc: "World-famous cheese and medieval architecture." }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-6">
                  <span className={`font-bold font-display text-xl ${idx === 0 ? 'text-accent-cyan' : idx === 1 ? 'text-accent-blue' : 'text-accent-purple'}`}>{item.step}</span>
                  <div>
                    <h4 className="font-bold text-surface-dark mb-1">{item.title}</h4>
                    <p className="text-sm text-slate-600 font-light">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            {/* Map Mockup */}
            <div className="aspect-square rounded-[3rem] bg-slate-100 border border-slate-200 overflow-hidden shadow-2xl relative group">
              <img 
                src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&q=80&w=1000" 
                alt="Map Background" 
                className="w-full h-full object-cover opacity-30 grayscale"
                referrerPolicy="no-referrer"
              />
              
              {/* Stylized Route Overlay */}
              <svg className="absolute inset-0 w-full h-full p-12 drop-shadow-[0_0_8px_rgba(0,240,255,0.8)]" viewBox="0 0 100 100">
                <motion.path 
                  d="M20,80 Q40,40 80,20" 
                  fill="none" 
                  stroke="#00F0FF" 
                  strokeWidth="0.5" 
                  strokeDasharray="2,2"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                />
                <motion.circle 
                  cx="20" cy="80" r="2" fill="#00F0FF" 
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                />
                <motion.circle 
                  cx="80" cy="20" r="2" fill="#8A2BE2" 
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: 1.5 }}
                />
              </svg>

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="glass-effect p-6 rounded-2xl shadow-xl text-center max-w-xs">
                  <MapPin className="w-8 h-8 text-accent-blue mx-auto mb-3" />
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">Integration Placeholder</p>
                  <p className="text-sm font-medium text-surface-dark">Google Maps Javascript API will be integrated here.</p>
                </div>
              </div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-accent-cyan/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-accent-purple/20 rounded-full blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

const SocialProof = () => {
  const testimonials = [
    {
      name: "Sarah Jenkins",
      role: "Travel Blogger",
      text: "The small group size made all the difference. We felt like we were traveling with friends rather than being part of a herd. The Mercedes van was incredibly comfortable!",
      rating: 5
    },
    {
      name: "Marcello Rossi",
      role: "Family Vacation",
      text: "Our guide was so knowledgeable and flexible. We spent extra time in Edam because we loved it so much. Truly a premium experience.",
      rating: 5
    }
  ];

  return (
    <section id="reviews" className="py-24 relative bg-surface-dark backdrop-blur-3xl text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,240,255,0.1),transparent_50%)]" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-sm font-bold text-accent-cyan tracking-widest uppercase mb-4">Guest Experiences</h2>
          <p className="text-4xl font-display font-bold mb-6">Loved by <span className="text-gradient-vibrant">Travelers</span></p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-24">
          {testimonials.map((t, idx) => (
            <div key={idx} className="p-10 rounded-[2.5rem] glass-dark relative">
              <div className="flex gap-1 mb-6">
                {[...Array(t.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-accent-cyan text-accent-cyan" />)}
              </div>
              <p className="text-xl font-light leading-relaxed mb-8 italic text-slate-200">"{t.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-accent-blue/20 flex items-center justify-center text-accent-cyan font-display font-bold text-xl">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="font-bold">{t.name}</p>
                  <p className="text-xs text-slate-400 uppercase tracking-widest">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Social Media Wall Mockup */}
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-8">Follow our journey @PremiumToursAMS</p>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="aspect-square rounded-2xl bg-white/5 overflow-hidden group relative">
                <img 
                  src={`https://picsum.photos/seed/travel${i}/400/400`} 
                  alt="Social Post" 
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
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

const Footer = () => {
  return (
    <footer className="bg-white pt-24 pb-12 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-surface-dark rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(0,240,255,0.3)]">
                <span className="text-white font-bold text-lg">P</span>
              </div>
              <span className="font-display font-bold text-lg tracking-tight text-surface-dark">
                PREMIUM <span className="font-light">TOURS</span>
              </span>
            </div>
            <p className="text-slate-500 font-light text-sm leading-relaxed mb-8">
              Boutique small-group experiences from Amsterdam. We focus on comfort, flexibility, and personal service.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:text-accent-cyan hover:border-accent-cyan transition-all"><Instagram className="w-4 h-4" /></a>
              <a href="#" className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:text-accent-blue hover:border-accent-blue transition-all"><Facebook className="w-4 h-4" /></a>
              <a href="#" className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:text-accent-purple hover:border-accent-purple transition-all"><Twitter className="w-4 h-4" /></a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-surface-dark mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm text-slate-500 font-light">
              <li><a href="#tours" className="hover:text-accent-cyan transition-colors">Our Tours</a></li>
              <li><a href="#why-us" className="hover:text-accent-cyan transition-colors">Why Choose Us</a></li>
              <li><a href="#routes" className="hover:text-accent-cyan transition-colors">Interactive Routes</a></li>
              <li><a href="#" className="hover:text-accent-cyan transition-colors">Custom Private Tours</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-surface-dark mb-6">Support</h4>
            <ul className="space-y-4 text-sm text-slate-500 font-light">
              <li><a href="#" className="hover:text-accent-cyan transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-accent-cyan transition-colors">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-accent-cyan transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-accent-cyan transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-surface-dark mb-6">Contact</h4>
            <ul className="space-y-4 text-sm text-slate-500 font-light">
              <li className="flex items-center gap-3"><MapPin className="w-4 h-4 text-accent-cyan" /> Amsterdam, Netherlands</li>
              <li className="flex items-center gap-3"><Globe className="w-4 h-4 text-accent-blue" /> info@premiumtours.nl</li>
              <li className="flex items-center gap-3"><ShieldCheck className="w-4 h-4 text-accent-purple" /> Licensed & Insured</li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-slate-400 font-light">
            © 2026 Premium Small-Group Tours. All rights reserved.
          </p>
          <div className="flex gap-8">
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4 opacity-30 grayscale hover:opacity-100 transition-opacity" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-4 opacity-30 grayscale hover:opacity-100 transition-opacity" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-4 opacity-30 grayscale hover:opacity-100 transition-opacity" />
          </div>
        </div>
      </div>
    </footer>
  );
};

const FinalCTA = () => {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative rounded-[3rem] glass-effect p-12 md:p-20 overflow-hidden text-center">
          {/* Background Decorative */}
          <div className="absolute top-0 left-0 w-full h-full opacity-30">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent-cyan/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-purple/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
          </div>

          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-surface-dark mb-8">
              Ready for an <span className="text-gradient-vibrant">unforgettable journey?</span>
            </h2>
            <p className="text-lg text-slate-600 font-light mb-12">
              Join our small groups and discover the hidden beauty of the Netherlands with unmatched comfort and personal service.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-futuristic px-10 py-5 rounded-full font-bold">
                Book Your Tour Now
              </button>
              <button className="px-10 py-5 bg-white text-surface-dark border border-slate-200 rounded-full font-bold hover:bg-slate-50 transition-all duration-300">
                Request Private Itinerary
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default function App() {
  return (
    <div className="font-sans relative min-h-screen">
      {/* Animated Light Beam Background */}
      <div className="fixed inset-0 z-[-1] bg-animated-mesh overflow-hidden">
        <div className="absolute top-[-50%] left-[10%] w-[20vw] h-[200%] bg-linear-to-b from-transparent via-accent-cyan/20 to-transparent transform origin-top animate-beam" style={{ animationDelay: '0s' }} />
        <div className="absolute top-[-50%] left-[50%] w-[30vw] h-[200%] bg-linear-to-b from-transparent via-accent-purple/20 to-transparent transform origin-top animate-beam" style={{ animationDelay: '4s' }} />
        <div className="absolute top-[-50%] left-[80%] w-[15vw] h-[200%] bg-linear-to-b from-transparent via-accent-blue/20 to-transparent transform origin-top animate-beam" style={{ animationDelay: '2s' }} />
      </div>

      <Navbar />
      <Hero />
      <ValueProp />
      <Tours />
      <MapSection />
      <SocialProof />
      <FinalCTA />
      <Footer />
    </div>
  );
}
