/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useMotionValue } from 'motion/react';
import { 
  ArrowRight, Coffee, Wifi, Shield, Printer, Calendar, 
  Globe, MapPin, Star, MoreHorizontal, ChevronRight, 
  Menu, X, Phone, Mail, Clock, Layout, Users, 
  Lock, Zap, Car, Wind, UserCheck, Play, Instagram, Linkedin, Twitter
} from 'lucide-react';

// --- Types ---
type Page = 'home' | 'office-spaces' | 'meeting-rooms' | 'private-offices' | 'about' | 'contact' | 'booking';

// --- Components ---

const Navbar = ({ activePage, setPage }: { activePage: Page, setPage: (p: Page) => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { label: string, id: Page }[] = [
    { label: 'Home', id: 'home' },
    { label: 'Office Spaces', id: 'office-spaces' },
    { label: 'Meeting Rooms', id: 'meeting-rooms' },
    { label: 'Private Offices', id: 'private-offices' },
    { label: 'About', id: 'about' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 inset-x-0 z-[100] px-8 py-6 flex justify-between items-center transition-all duration-500 ${isScrolled ? 'bg-deep-teal/95 backdrop-blur-xl border-b border-white/10 py-4 shadow-lg' : 'bg-transparent'}`}
    >
      <div 
        onClick={() => setPage('home')}
        className={`font-display italic text-2xl font-bold tracking-tight cursor-pointer group ${isScrolled ? 'text-white' : 'text-mint-cream'}`}
      >
        Ambar <span className="text-muted-teal group-hover:text-white transition-colors">Workspace</span>
      </div>
      
      <div className={`hidden lg:flex gap-10 text-[11px] font-bold uppercase tracking-[0.2em] ${isScrolled ? 'text-mint-cream/70' : 'text-mint-cream/60'}`}>
        {navItems.map(item => (
          <button 
            key={item.id} 
            onClick={() => setPage(item.id)} 
            className={`hover:text-white transition-all relative py-2 ${activePage === item.id ? 'text-white' : ''}`}
          >
            {item.label}
            {activePage === item.id && (
              <motion.div layoutId="nav-pill" className="absolute -bottom-1 left-0 right-0 h-[1px] bg-muted-teal" />
            )}
          </button>
        ))}
      </div>

      <div className="hidden lg:block">
         <button 
          onClick={() => setPage('booking')}
          className="bg-muted-teal text-white px-8 py-3 rounded-full text-[11px] font-black uppercase tracking-widest hover:bg-white hover:text-deep-teal hover:scale-105 transition-all shadow-xl shadow-muted-teal/20"
        >
          Book Now
        </button>
      </div>

      <button onClick={() => setMobileMenuOpen(true)} className="lg:hidden text-white"><Menu size={24} /></button>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 bg-deep-teal z-[200] flex flex-col p-12"
          >
            <div className="flex justify-between items-center mb-16">
              <div className="font-display italic text-2xl font-bold tracking-tight text-white">Ambar</div>
              <button onClick={() => setMobileMenuOpen(false)} className="text-white"><X size={32} /></button>
            </div>
            <div className="flex flex-col gap-8">
              {navItems.map(item => (
                <button 
                  key={item.id} 
                  onClick={() => { setPage(item.id); setMobileMenuOpen(false); }} 
                  className="text-4xl font-display italic text-white text-left hover:text-muted-teal transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>
            <button 
              onClick={() => { setPage('booking'); setMobileMenuOpen(false); }}
              className="mt-20 bg-muted-teal text-white w-full py-6 rounded-full font-black text-sm uppercase tracking-widest"
            >
              Book Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

// --- Footer ---
const Footer = ({ setPage }: { setPage: (p: Page) => void }) => (
  <footer className="bg-deep-teal border-t border-white/10 pt-24 pb-12 px-8 text-mint-cream">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20 text-mint-cream/70">
      <div>
        <div className="font-display italic text-3xl font-bold tracking-tight text-white mb-6">Ambar</div>
        <p className="text-sm leading-relaxed mb-8 max-w-xs">
          Redefining executive workspaces with a blend of luxury, productivity, and international excellence.
        </p>
        <div className="flex gap-4">
          {[Instagram, Linkedin, Twitter].map((Icon, i) => (
            <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-muted-teal hover:text-white hover:border-muted-teal transition-all">
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>
      <div>
        <h4 className="text-white font-bold uppercase tracking-widest text-[11px] mb-8">Quick Links</h4>
        <ul className="space-y-4 text-sm">
          {['Home', 'Office Spaces', 'Meeting Rooms', 'Private Offices', 'About', 'Contact'].map(link => (
            <li key={link}><button onClick={() => setPage(link.toLowerCase().replace(' ', '-') as Page)} className="hover:text-muted-teal transition-colors">{link}</button></li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="text-white font-bold uppercase tracking-widest text-[11px] mb-8">Newsletter</h4>
        <p className="text-xs mb-6">Join our community for exclusive insights and premium offers.</p>
        <div className="flex bg-white/10 border border-white/20 rounded-full overflow-hidden p-1">
          <input type="email" placeholder="Email Address" className="bg-transparent flex-1 px-4 py-2 text-xs focus:outline-none placeholder:text-mint-cream/40" />
          <button className="bg-muted-teal text-white px-6 py-2 rounded-full font-bold text-[10px] uppercase tracking-wider hover:bg-white hover:text-deep-teal transition-colors">Join</button>
        </div>
      </div>
      <div>
        <h4 className="text-white font-bold uppercase tracking-widest text-[11px] mb-8">Contact Us</h4>
        <ul className="space-y-4 text-sm">
          <li className="flex gap-3"><MapPin size={16} className="text-muted-teal" /> 42 Innovation Blvd, NY 10013</li>
          <li className="flex gap-3"><Phone size={16} className="text-muted-teal" /> +1 (212) 555-0198</li>
          <li className="flex gap-3"><Mail size={16} className="text-muted-teal" /> hello@ambarworkspace.com</li>
          <li className="flex gap-3 font-bold text-muted-teal"><Zap size={16} /> WhatsApp Support</li>
        </ul>
      </div>
    </div>
    <div className="max-w-7xl mx-auto pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-bold uppercase tracking-[0.2em] text-mint-cream/30">
      <p>© 2026 Ambar Workspace. All Rights Reserved.</p>
      <div className="flex gap-8">
        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
      </div>
    </div>
  </footer>
);

// --- Sections & Pages ---
const HeroSection = ({ setPage }: { setPage: (p: Page) => void }) => (
  <section className="relative h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
    {/* Cinematic Background */}
    <div className="absolute inset-0 z-0">
      <img 
        src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2000&auto=format&fit=crop" 
        className="w-full h-full object-cover grayscale brightness-[0.4]" 
        alt="Premium Office"
      />
      <div className="absolute inset-0 bg-deep-teal/60 mix-blend-multiply" />
      <div className="absolute inset-0 bg-gradient-to-b from-deep-teal/40 via-deep-teal/60 to-deep-teal" />
    </div>

    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      className="z-10 max-w-5xl"
    >

      <h1 className="font-display text-5xl sm:text-6xl md:text-[110px] leading-[1.1] md:leading-[0.9] font-medium tracking-tighter text-mint-cream mb-8 luxury-shadow">
        Premium Workspaces<br className="hidden md:block" /><span className="italic text-mint-cream/40 ml-2 md:ml-0">Designed for Productivity.</span>
      </h1>
      <p className="max-w-2xl mx-auto text-mint-cream/60 text-lg md:text-xl font-medium mb-12">
        Flexible coworking spaces, private offices, and meeting rooms meticulously crafted for startups, professionals, and global corporations.
      </p>
      <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
        <button onClick={() => setPage('office-spaces')} className="group flex items-center gap-4 bg-muted-teal text-white px-10 py-5 rounded-full font-bold text-sm uppercase tracking-widest shadow-2xl hover:bg-white hover:text-deep-teal transition-all">
          View Office Spaces <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </button>
        <button onClick={() => setPage('booking')} className="bg-mint-cream text-deep-teal px-10 py-5 rounded-full font-bold text-sm uppercase tracking-widest shadow-xl shadow-black/10 hover:bg-muted-teal hover:text-white transition-all">
          Book Now
        </button>
        <button className="flex items-center gap-3 text-mint-cream border border-mint-cream/20 px-10 py-5 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-white/10 transition-all">
          <Play size={18} className="fill-mint-cream" /> Virtual Tour
        </button>
      </div>
    </motion.div>

    <motion.div 
      animate={{ y: [0, 10, 0] }}
      transition={{ duration: 2, repeat: Infinity }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-mint-cream/40"
    >
      <span className="text-[10px] font-black uppercase tracking-widest">Scroll</span>
      <div className="w-[1px] h-12 bg-gradient-to-b from-mint-cream/40 to-transparent" />
    </motion.div>
  </section>
);

const TrustSection = () => {
  const benefits = [
    { icon: <Wifi />, title: 'High-speed internet', desc: '1 Gbps Dedicated Fiber' },
    { icon: <Lock />, title: 'Premium Private Offices', desc: 'Sound-proof Executive Suites' },
    { icon: <Users />, title: 'Meeting Rooms', desc: 'State-of-the-art AV' },
    { icon: <UserCheck />, title: 'Reception Service', desc: 'Professional Concierge' },
    { icon: <Shield />, title: '24/7 Security', desc: 'Biometric & CCTV' },
    { icon: <Car />, title: 'Luxury Parking', desc: 'Reserved Member Space' },
    { icon: <Coffee />, title: 'Coffee & Snacks', desc: 'Premium Arabica Bar' },
    { icon: <Wind />, title: 'Smart AC', desc: 'Individual Climate Control' },
  ];

  return (
    <section className="py-32 bg-mint-cream">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {benefits.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center group"
            >
              <div className="w-16 h-16 rounded-2xl bg-deep-teal/5 flex items-center justify-center text-deep-teal mb-6 group-hover:bg-muted-teal group-hover:text-white transition-all duration-500 luxury-shadow">
                {React.cloneElement(item.icon as React.ReactElement, { size: 28 })}
              </div>
              <h3 className="text-dark font-bold text-sm uppercase tracking-wider mb-2">{item.title}</h3>
              <p className="text-secondary text-[11px] font-bold uppercase tracking-widest">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Showcase = ({ setPage }: { setPage: (p: Page) => void }) => {
  const spaces = [
    { 
      id: 'coworking', 
      title: 'Coworking Spaces', 
      img: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1200&auto=format&fit=crop',
      desc: 'Collaborative environments for the world’s most ambitious minds.'
    },
    { 
      id: 'private-offices', 
      title: 'Private Offices', 
      img: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1200&auto=format&fit=crop',
      desc: 'Exclusive, glass-walled suites for individual focus and team synergy.'
    },
    { 
      id: 'meeting-rooms', 
      title: 'Meeting Rooms', 
      img: 'https://images.unsplash.com/photo-1431540015161-0bf868a2d407?q=80&w=1200&auto=format&fit=crop',
      desc: 'Boardrooms designed for high-stakes decision making.'
    },
  ];

  return (
    <section id="office-spaces" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <span className="text-muted-teal font-black uppercase tracking-[0.4em] text-[11px] mb-4 block">Collections</span>
            <h2 className="font-display text-4xl md:text-6xl text-dark font-medium">Curated Work Environs.</h2>
          </div>
          <p className="max-w-md text-secondary text-sm italic">
            "Space is not just where we work, but how we think. Discover your perfect cognitive environment."
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {spaces.map((space, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className="group relative h-[600px] overflow-hidden rounded-[32px] cursor-pointer shadow-lg hover:shadow-2xl transition-shadow duration-500"
              onClick={() => setPage(space.id as Page)}
            >
              <img 
                src={space.img} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                alt={space.title}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-text/90 via-dark-text/20 to-transparent" />
              <div className="absolute inset-0 border border-white/10 rounded-[32px] m-4 pointer-events-none group-hover:border-muted-teal transition-all duration-700" />
              
              <div className="absolute bottom-12 left-12 right-12">
                <h3 className="font-display text-4xl text-white font-medium mb-4">{space.title}</h3>
                <p className="text-white/70 text-sm mb-8 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                  {space.desc}
                </p>
                <div className="flex items-center gap-4 text-muted-teal uppercase text-[10px] font-black tracking-widest group-hover:gap-6 transition-all">
                  Explore Details <ChevronRight size={16} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const VirtualTour = () => (
  <section className="py-32 bg-mint-cream overflow-hidden">
    <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 items-center gap-20">
      <div className="relative aspect-video rounded-[40px] overflow-hidden bg-deep-teal shadow-2xl flex items-center justify-center group">
         <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1200&auto=format&fit=crop')] bg-cover opacity-20 filter grayscale" />
         <div className="z-10 text-center">
            <span className="px-4 py-1 border border-white/30 rounded-full text-[9px] font-black uppercase tracking-widest text-white mb-6 inline-block">Interactive Experience</span>
            <h3 className="text-white font-display text-5xl italic mb-8">Coming Soon.</h3>
            <div className="w-20 h-20 rounded-full border border-white/30 flex items-center justify-center mx-auto text-white group-hover:bg-white group-hover:text-deep-teal transition-all duration-500">
               <Play size={24} className="fill-current ml-1" />
            </div>
         </div>
      </div>
      <div>
        <span className="text-muted-teal font-black uppercase tracking-[0.4em] text-[11px] mb-4 block">The Experience</span>
        <h2 className="font-display text-4xl md:text-6xl text-dark font-medium leading-tight mb-8">Explore Our Spaces<br />in <span className="italic text-deep-teal">360° Vision.</span></h2>
        <p className="text-secondary leading-relaxed mb-10 text-lg">
          We are building an immersive digital experience that allows you to walk through our corridors, step into our offices, and feel the Ambar ambiance from anywhere in the world.
        </p>
        <button className="flex items-center gap-4 text-deep-teal font-black text-xs uppercase tracking-widest border-b border-deep-teal/20 pb-2 hover:border-deep-teal transition-all">
          Get Notified <ArrowRight size={16} />
        </button>
      </div>
    </div>
  </section>
);

const Testimonials = () => {
  const reviews = [
    { name: 'Elena Vance', company: 'Lumon Industries', role: 'Executive Director', text: 'The level of professionalism and luxury at Ambar is unparalleled. It truly is the international standard.' },
    { name: 'Mark S.', company: 'Freelance Architect', role: 'Principal Designer', text: 'Clean spacing, perfect lighting, and white-glove service. My productivity has reached new heights since moving here.' },
    { name: 'Sarah J.', company: 'RemoteGlobal', role: 'Head of Operations', text: 'Managing a remote team from Ambar is a dream. The meeting rooms are cutting-edge and always impress our clients.' },
  ];

  return (
    <section className="py-32 bg-deep-teal relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-muted-teal/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <h2 className="font-display text-4xl md:text-6xl text-white text-center mb-24 luxury-shadow">What the <span className="italic text-muted-teal">Elite</span> Say.</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {reviews.map((rev, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className="bg-white/[0.03] backdrop-blur-md p-12 rounded-[32px] border border-white/10 relative"
            >
              <div className="flex gap-1 text-muted-teal mb-8">
                {[...Array(5)].map((_, j) => <Star key={j} size={14} fill="currentColor" />)}
              </div>
              <p className="text-mint-cream/70 italic text-lg leading-relaxed mb-10">"{rev.text}"</p>
              <div>
                <h5 className="text-white font-bold text-sm tracking-wide">{rev.name}</h5>
                <p className="text-[10px] font-black uppercase tracking-widest text-muted-teal mt-1">{rev.company} / {rev.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactSection = ({ isFullContent = false }: { isFullContent?: boolean }) => (
  <section className={`${isFullContent ? 'min-h-screen pt-40' : 'py-32'} pb-32 px-8 bg-mint-cream`}>
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
        <div>
           <span className="text-muted-teal font-black uppercase tracking-[0.4em] text-[11px] mb-4 block">Connect</span>
           <h1 className="font-display text-5xl md:text-7xl text-dark font-medium mb-12">Let’s Start a<br /><span className="italic">Conversation.</span></h1>
           <p className="text-secondary text-xl leading-relaxed mb-16">
              Our executive team is ready to help you find the perfect workspace for your needs. Reach out for inquiries, tours, or corporate packages.
           </p>

           <div className="space-y-10">
              <div className="flex items-start gap-6">
                 <div className="w-12 h-12 rounded-xl bg-white border border-soft shadow-sm flex items-center justify-center text-deep-teal"><MapPin size={20} /></div>
                 <div>
                    <h4 className="text-dark font-bold text-sm uppercase tracking-widest mb-1">Our Location</h4>
                    <p className="text-secondary text-sm">42 Innovation Boulevard, NY 10013</p>
                 </div>
              </div>
              <div className="flex items-start gap-6">
                 <div className="w-12 h-12 rounded-xl bg-white border border-soft shadow-sm flex items-center justify-center text-deep-teal"><Phone size={20} /></div>
                 <div>
                    <h4 className="text-dark font-bold text-sm uppercase tracking-widest mb-1">Call Us</h4>
                    <p className="text-secondary text-sm">+1 (212) 555-0198</p>
                 </div>
              </div>
              <div className="flex items-start gap-6">
                 <div className="w-12 h-12 rounded-xl bg-white border border-soft shadow-sm flex items-center justify-center text-deep-teal"><Clock size={20} /></div>
                 <div>
                    <h4 className="text-dark font-bold text-sm uppercase tracking-widest mb-1">Working Hours</h4>
                    <p className="text-secondary text-sm">Mon-Fri: 8AM - 8PM | Sat: 10AM - 4PM</p>
                 </div>
              </div>
           </div>
        </div>

        <div className="bg-white p-12 md:p-16 rounded-[40px] border border-soft shadow-xl">
           <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-secondary/60">Full Name</label>
                    <input type="text" className="w-full bg-mint-cream/30 border border-soft rounded-xl px-6 py-4 text-sm focus:outline-none focus:border-muted-teal transition-colors" placeholder="John Doe" />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-secondary/60">Email Address</label>
                    <input type="email" className="w-full bg-mint-cream/30 border border-soft rounded-xl px-6 py-4 text-sm focus:outline-none focus:border-muted-teal transition-colors" placeholder="john@company.com" />
                 </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-secondary/60">Phone Number</label>
                    <input type="tel" className="w-full bg-mint-cream/30 border border-soft rounded-xl px-6 py-4 text-sm focus:outline-none focus:border-muted-teal transition-colors" placeholder="+1 (212) 000-0000" />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-secondary/60">Company Name</label>
                    <input type="text" className="w-full bg-mint-cream/30 border border-soft rounded-xl px-6 py-4 text-sm focus:outline-none focus:border-muted-teal transition-colors" placeholder="Acme Corp" />
                 </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-secondary/60">Office Type Interested In</label>
                    <select className="w-full bg-mint-cream/30 border border-soft rounded-xl px-6 py-4 text-sm focus:outline-none focus:border-muted-teal transition-colors text-dark/70">
                       <option>Private Office</option>
                       <option>Meeting Room</option>
                       <option>Coworking Space</option>
                       <option>Custom Suite</option>
                    </select>
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-secondary/60">Preferred Move-in Date</label>
                    <input type="date" className="w-full bg-mint-cream/30 border border-soft rounded-xl px-6 py-4 text-sm focus:outline-none focus:border-muted-teal transition-colors" />
                 </div>
              </div>
              <div className="space-y-2">
                 <label className="text-[10px] font-black uppercase tracking-widest text-secondary/60">Message</label>
                 <textarea rows={4} className="w-full bg-mint-cream/30 border border-soft rounded-xl px-6 py-4 text-sm focus:outline-none focus:border-muted-teal transition-colors resize-none" placeholder="How can we help you?" />
              </div>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button type="submit" className="flex-1 bg-muted-teal text-white py-5 rounded-full font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-muted-teal/10 hover:bg-deep-teal transition-all">
                  Submit Inquiry
                </button>
                <button type="button" className="flex-1 border border-deep-teal text-deep-teal py-5 rounded-full font-black text-xs uppercase tracking-[0.2em] hover:bg-deep-teal hover:text-white transition-all">
                  Book Now
                </button>
              </div>
           </form>
        </div>
      </div>
    </div>
  </section>
);

const AboutPage = () => (
  <section className="min-h-screen bg-mint-cream pt-40 px-8 text-center pb-32">
     <div className="max-w-4xl mx-auto">
        <span className="text-muted-teal font-black uppercase tracking-[0.4em] text-[11px] mb-8 block">Our Story</span>
        <h1 className="font-display text-5xl md:text-8xl text-dark font-medium mb-12">Crafting the Future of <span className="italic text-deep-teal">Work.</span></h1>
        <div className="aspect-video rounded-[60px] overflow-hidden mb-20 shadow-2xl relative border-8 border-white">
           <img src="https://images.unsplash.com/photo-1497215842964-222b430dc094?q=80&w=1200&auto=format&fit=crop" className="w-full h-full object-cover grayscale brightness-90 shadow-inner" alt="Team" />
           <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-32 h-32 rounded-full border border-muted-teal/40 flex items-center justify-center backdrop-blur-md">
                 <div className="w-24 h-24 rounded-full bg-muted-teal text-white flex items-center justify-center font-display text-3xl italic">A</div>
              </div>
           </div>
        </div>
        <p className="text-secondary text-xl leading-relaxed max-w-2xl mx-auto italic font-medium">
           "Founded on the principles of luxury, utility, and elite community, Ambar Workspace is more than a coworking brand. It is an incubator for excellence."
        </p>
     </div>
  </section>
);

const BookingPage = () => (
  <section className="min-h-screen pt-40 bg-mint-cream flex items-center justify-center px-8 pb-32">
     <div className="max-w-xl w-full bg-white p-12 md:p-16 rounded-[60px] text-center border border-soft shadow-2xl">
        <div className="w-20 h-20 bg-muted-teal rounded-3xl flex items-center justify-center mx-auto mb-10 text-white luxury-shadow">
           <Calendar size={32} />
        </div>
        <h2 className="font-display text-5xl text-dark mb-6">Schedule Your Visit.</h2>
        <p className="text-secondary mb-12">Experience the Ambar standard firsthand. Book your personalized tour today.</p>
        
        <form className="space-y-4 text-left">
           <div className="space-y-1">
              <label className="text-[10px] font-black uppercase tracking-widest text-secondary/60 ml-4">Full Name</label>
              <input type="text" className="w-full bg-mint-cream/30 border border-soft rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-muted-teal" placeholder="John Doe" />
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                 <label className="text-[10px] font-black uppercase tracking-widest text-secondary/60 ml-4">Email</label>
                 <input type="email" className="w-full bg-mint-cream/30 border border-soft rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-muted-teal" placeholder="john@company.com" />
              </div>
              <div className="space-y-1">
                 <label className="text-[10px] font-black uppercase tracking-widest text-secondary/60 ml-4">Phone</label>
                 <input type="tel" className="w-full bg-mint-cream/30 border border-soft rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-muted-teal" placeholder="+1 (212) 000-0000" />
              </div>
           </div>

           <div className="space-y-1">
              <label className="text-[10px] font-black uppercase tracking-widest text-secondary/60 ml-4">Company Name</label>
              <input type="text" className="w-full bg-mint-cream/30 border border-soft rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-muted-teal" placeholder="Acme Corp" />
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                 <label className="text-[10px] font-black uppercase tracking-widest text-secondary/60 ml-4">Office Type</label>
                 <select className="w-full bg-mint-cream/30 border border-soft rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-muted-teal text-dark/70">
                    <option>Private Office</option>
                    <option>Meeting Room</option>
                    <option>Coworking Space</option>
                    <option>Custom Suite</option>
                 </select>
              </div>
              <div className="space-y-1">
                 <label className="text-[10px] font-black uppercase tracking-widest text-secondary/60 ml-4">Move-in Date</label>
                 <input type="date" className="w-full bg-mint-cream/30 border border-soft rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-muted-teal" />
              </div>
           </div>

           <div className="space-y-1">
              <label className="text-[10px] font-black uppercase tracking-widest text-secondary/60 ml-4">Message</label>
              <textarea rows={3} className="w-full bg-mint-cream/30 border border-soft rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-muted-teal resize-none" placeholder="Special requirements?" />
           </div>

           <button type="submit" className="w-full bg-muted-teal text-white py-5 rounded-full font-black text-xs uppercase tracking-widest shadow-xl shadow-muted-teal/10 hover:bg-deep-teal transition-all mt-4">Confirm Booking</button>
        </form>
     </div>
  </section>
);

const MapSection = () => (
  <section className="py-32 bg-mint-cream">
    <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <div className="order-2 lg:order-1">
        <div className="aspect-square lg:aspect-video rounded-[40px] overflow-hidden grayscale brightness-90 border-4 border-soft luxury-shadow relative">
           <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.2219904250242!2d-74.0011!3d40.7128!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2588f046ee661%3A0x870f39612c033eac!2sInnovation%20Blvd!5e0!3m2!1sen!2sus!4v1715254000000!5m2!1sen!2sus" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={true} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="absolute inset-0 pointer-events-none border-[20px] border-mint-cream" />
        </div>
      </div>
      <div className="order-1 lg:order-2">
        <span className="text-muted-teal font-black uppercase tracking-[0.4em] text-[11px] mb-4 block">Visit Us</span>
        <h2 className="font-display text-4xl md:text-6xl text-dark font-medium leading-tight mb-8">In the Heart of <span className="italic text-deep-teal">Innovation.</span></h2>
        <div className="space-y-8">
           <div className="flex gap-6">
              <MapPin className="text-muted-teal shrink-0" />
              <div>
                 <h4 className="text-dark font-bold uppercase tracking-widest text-xs mb-2">Address</h4>
                 <p className="text-secondary text-sm">42 Innovation Boulevard, Tech District<br />New York, NY 10013</p>
              </div>
           </div>
           <div className="flex gap-6">
              <Clock className="text-muted-teal shrink-0" />
              <div>
                 <h4 className="text-dark font-bold uppercase tracking-widest text-xs mb-2">Elite Support Hours</h4>
                 <p className="text-secondary text-sm">Members: 24/7 Access<br />Reception: Mon-Fri, 8AM - 8PM</p>
              </div>
           </div>
           <div className="flex gap-6">
              <Mail className="text-muted-teal shrink-0" />
              <div>
                 <h4 className="text-dark font-bold uppercase tracking-widest text-xs mb-2">Concierge</h4>
                 <p className="text-secondary text-sm">concierge@ambarworkspace.com<br />+1 (212) 555-0198</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  </section>
);

// --- Main App ---

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const cursorSpringX = useSpring(cursorX, { stiffness: 400, damping: 40 });
  const cursorSpringY = useSpring(cursorY, { stiffness: 400, damping: 40 });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const handleMouseMove = (e: React.MouseEvent) => {
    cursorX.set(e.clientX);
    cursorY.set(e.clientY);
  };

  return (
    <div 
      onMouseMove={handleMouseMove}
      className="relative min-h-screen bg-mint-cream text-dark font-sans cursor-none selection:bg-muted-teal/30 selection:text-white"
    >
      <div className="grain-overlay" />
      
       <motion.div 
        className="fixed top-0 left-0 w-12 h-12 rounded-full border border-muted-teal/30 z-[300] pointer-events-none hidden lg:flex items-center justify-center backdrop-blur-[2px]"
        style={{ 
          x: cursorSpringX,
          y: cursorSpringY,
          translateX: "-50%",
          translateY: "-50%"
        }}
      >
        <div className="w-1.5 h-1.5 bg-muted-teal rounded-full" />
      </motion.div>

      <Navbar activePage={currentPage} setPage={setCurrentPage} />
      
      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          >
            {currentPage === 'home' && (
              <>
                <HeroSection setPage={setCurrentPage} />
                <TrustSection />
                <Showcase setPage={setCurrentPage} />
                <VirtualTour />
                <Testimonials />
                <MapSection />
                <ContactSection />
              </>
            )}

            {currentPage === 'office-spaces' && <Showcase setPage={setCurrentPage} />}
            {currentPage === 'meeting-rooms' && <Showcase setPage={setCurrentPage} />}
            {currentPage === 'private-offices' && <Showcase setPage={setCurrentPage} />}
            {currentPage === 'about' && <AboutPage />}
            {currentPage === 'contact' && <ContactSection isFullContent={true} />}
            {currentPage === 'booking' && <BookingPage />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer setPage={setCurrentPage} />
    </div>
  );
}

