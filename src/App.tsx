/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  ShoppingBasket, 
  MapPin, 
  Menu, 
  X, 
  Tag, 
  Award, 
  Store, 
  ChevronRight, 
  Instagram, 
  Facebook, 
  Twitter, 
  MessageCircle,
  Bell,
  Clock,
  CheckCircle2,
  Phone
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
interface Deal {
  id: number;
  emoji: string;
  name: string;
  price: string;
  badge: string;
}

interface StoreLocation {
  name: string;
  address: string;
  hours: string;
  area: 'Mainland' | 'Island' | 'Ogun';
}

// --- Data ---
const DEALS: Deal[] = [
  { id: 1, emoji: '🍚', name: 'Big Bull 25KG Rice', price: '31,000', badge: 'Best Seller' },
  { id: 2, emoji: '🍺', name: 'Malta Guinness (bottle)', price: '500', badge: 'Daily Drink' },
  { id: 3, emoji: '🍞', name: 'Treos Whole Wheat Bread 600g', price: '1,100', badge: 'Fresh Daily' },
  { id: 4, emoji: '🛍️', name: 'Sisi Braids Hair Extension', price: '2,200', badge: 'Style Deal' },
  { id: 5, emoji: '🍺', name: 'Malta Guinness Carton', price: '12,000', badge: 'Bulk Save' },
  { id: 6, emoji: '🥖', name: 'Treos Loaf Bread', price: '1,100', badge: 'Fresh Daily' },
];

const LOCATIONS: StoreLocation[] = [
  { name: 'Bokku Lawanson', address: '115 Ebun St, Lawanson', hours: 'Mon–Sun, 9am–9pm', area: 'Mainland' },
  { name: 'Bokku Orile-Iganmu', address: '24 Imalenfe-Alafia St', hours: 'Mon–Sun, 9am–9pm', area: 'Mainland' },
  { name: 'Bokku Idimu', address: 'Idimu Road, Lagos', hours: 'Mon–Sun, 9am–9pm', area: 'Mainland' },
  { name: 'Bokku Fagba', address: 'Fagba Intersection, Lagos', hours: 'Mon–Sun, 9am–9pm', area: 'Mainland' },
  { name: 'Bokku Jankara', address: 'Jankara Market Area', hours: 'Mon–Sun, 9am–9pm', area: 'Mainland' },
  { name: 'Bokku Ijede', address: 'Ijede Road, Ikorodu', hours: 'Mon–Sun, 9am–9pm', area: 'Mainland' },
  { name: 'Bokku Mowe', address: '18 Market Street, Mowe', hours: 'Mon–Sun, 9am–9pm', area: 'Ogun' },
];

// --- Components ---

const ScrollReveal = ({ children, className = "" }: { children: React.ReactNode, className?: string, key?: React.Key }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  return (
    <div ref={ref} className={`scroll-reveal ${className}`}>
      {children}
    </div>
  );
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Deals', href: '#deals' },
    { name: 'Our Stores', href: '#stores' },
    { name: 'About Us', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <div className="relative">
      {/* 1. NAVIGATION BAR */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass-nav py-3 border-b border-gray-100 shadow-sm' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center text-white">
          <a href="#home" className="flex items-center gap-2 group">
            <span className={`text-4xl logo-italic ${isScrolled ? 'text-bokku-red' : 'text-white'}`}>bokku!</span>
            <span className="bg-bokku-yellow text-black text-[10px] font-black px-2 py-0.5 rounded tracking-widest hidden sm:block">NIGERIA'S #1</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className={`text-sm tracking-widest uppercase font-black hover:text-bokku-red transition-all ${isScrolled ? 'text-gray-900 opacity-80' : 'text-white opacity-80'}`}
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#stores" 
              className={`text-xs px-6 py-2.5 rounded font-black uppercase tracking-widest transition-all ${isScrolled ? 'bg-bokku-red text-white hover:bg-black' : 'bg-white text-bokku-red hover:bg-bokku-yellow hover:text-bokku-black'}`}
            >
              Find a Store
            </a>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? (
              <X className={isScrolled ? 'text-black' : 'text-white'} />
            ) : (
              <Menu className={isScrolled ? 'text-black' : 'text-white'} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
            >
              <div className="flex flex-col p-4 gap-4">
                {navLinks.map((link) => (
                  <a 
                    key={link.name} 
                    href={link.href} 
                    onClick={() => setIsMenuOpen(false)}
                    className="text-sm font-black text-gray-800 uppercase tracking-widest"
                  >
                    {link.name}
                  </a>
                ))}
                <a 
                  href="#stores" 
                  onClick={() => setIsMenuOpen(false)}
                  className="bg-bokku-red text-white text-center py-3 rounded-lg font-black uppercase text-xs tracking-widest"
                >
                  Find a Store
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* 2. HERO SECTION */}
      <section id="home" className="relative min-h-[90vh] flex items-center bg-bokku-red pt-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-12 gap-12 items-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="col-span-12 md:col-span-5 text-white text-center md:text-left"
          >
            <h1 className="text-7xl md:text-8xl leading-[0.8] mb-8">
              Everyday <br />
              is Black <br />
              <span className="text-bokku-yellow">Friday</span>
            </h1>
            <p className="text-lg md:text-xl font-bold mb-10 text-white/90 leading-snug md:max-w-md">
              High-Quality Groceries. Lowest Prices. No Gimmicks. <br /><strong>Every. Single. Day.</strong>
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start uppercase">
              <a href="#stores" className="bg-black text-white hover:bg-bokku-yellow hover:text-black px-10 py-5 rounded font-black text-sm tracking-widest transition-all">
                Shop Now
              </a>
              <a href="#about" className="border-2 border-white text-white hover:bg-white/10 px-10 py-5 rounded font-black text-sm tracking-widest transition-all">
                Our Mission
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden md:flex col-span-7 justify-end"
          >
            <div className="bg-white rounded-3xl p-12 text-black shadow-2xl relative max-w-lg transform rotate-2">
              <div className="absolute top-0 right-0 px-6 py-2 bg-bokku-yellow font-black text-xs uppercase tracking-widest rounded-bl-2xl">Featured Item</div>
              <div className="flex flex-col gap-6">
                <div className="text-7xl">🍞</div>
                <h2 className="text-4xl font-black italic">Treos Whole Wheat</h2>
                <div className="text-6xl font-black text-bokku-red tracking-tighter">₦1,100</div>
                <div className="space-y-4 pt-8 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xs font-black uppercase opacity-40">Fresh Daily Store-Made</span>
                  <div className="bg-green-600 text-white text-[10px] font-black px-3 py-1 rounded">IN STOCK</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. VALUE PROPOSITION STRIP */}
      <section className="bg-white border-b border-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 shrink-0 bg-bokku-yellow text-black flex items-center justify-center rounded font-black text-2xl shadow-sm">🛒</div>
            <div>
              <h3 className="text-xs font-black uppercase tracking-widest mb-1">Lowest Prices</h3>
              <p className="text-gray-500 font-bold text-xs uppercase">No promos. Just permanent low prices.</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 shrink-0 bg-bokku-yellow text-black flex items-center justify-center rounded font-black text-2xl shadow-sm">🏆</div>
            <div>
              <h3 className="text-xs font-black uppercase tracking-widest mb-1">Quality Guaranteed</h3>
              <p className="text-gray-500 font-bold text-xs uppercase">Handpicked from trusted sources.</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 shrink-0 bg-bokku-yellow text-black flex items-center justify-center rounded font-black text-2xl shadow-sm">📍</div>
            <div>
              <h3 className="text-xs font-black uppercase tracking-widest mb-1">27+ Locations</h3>
              <p className="text-gray-500 font-bold text-xs uppercase">Lagos & Ogun community stores.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURED DEALS SECTION */}
      <section id="deals" className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-16 border-b-4 border-bokku-red pb-4">
            <ScrollReveal>
              <h2 className="text-4xl italic leading-none">Unbeatable Deals 🔥</h2>
            </ScrollReveal>
            <span className="text-[10px] opacity-40 uppercase font-black hidden sm:block tracking-widest mb-2">Prices valid in-store only</span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 md:gap-8">
            {DEALS.map((deal, index) => (
              <ScrollReveal key={deal.id} className={`delay-${index * 100}`}>
                <div className="bg-gray-50 rounded-2xl p-6 md:p-8 flex flex-col justify-between h-full border border-transparent hover:border-bokku-red hover:bg-white hover:shadow-xl transition-all group">
                  <div>
                    <span className="text-5xl mb-6 block group-hover:scale-110 transition-transform duration-300">{deal.emoji}</span>
                    <span className="text-[10px] font-black uppercase text-bokku-red tracking-widest block mb-1">{deal.badge}</span>
                    <h3 className="text-sm md:text-base font-black mb-4 uppercase leading-tight line-clamp-2">{deal.name}</h3>
                  </div>
                  <div className="pt-4 border-t border-gray-200">
                    <div className="text-3xl md:text-4xl font-black text-bokku-red tracking-tighter">₦{deal.price}</div>
                    <span className="text-[9px] uppercase tracking-widest text-green-600 font-black mt-2 inline-block">Best Price Guaranteed</span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-6 p-10 bg-bokku-yellow rounded-3xl">
            <div className="text-left">
              <h3 className="text-2xl font-black mb-1">The Daily List is here</h3>
              <p className="font-bold text-sm tracking-wide opacity-80 uppercase">Download the full inventory with current store prices</p>
            </div>
            <button className="whitespace-nowrap bg-black text-white px-8 py-4 rounded font-black text-sm uppercase tracking-widest hover:scale-105 transition-all shadow-xl">
              Get Price List 📋
            </button>
          </ScrollReveal>
        </div>
      </section>

      {/* 5. WHY BOKKU SECTION */}
      <section className="py-24 bg-bokku-red text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="editorial-grid md:grid">
            <div className="col-span-12 md:col-span-6">
              <ScrollReveal>
                <h2 className="text-5xl md:text-7xl mb-12">
                  No Fluff. <br />
                  No Gimmicks. <br />
                  <span className="text-bokku-yellow">Just Price.</span>
                </h2>
                <div className="space-y-12">
                  <div className="border-l-4 border-bokku-yellow pl-6">
                    <h4 className="text-xl font-black mb-2 uppercase tracking-tight">Zero Hidden Charges</h4>
                    <p className="text-white/70 font-bold text-sm leading-relaxed max-w-sm">No VAT surprise at the counter. The price you see on the shelf is exactly what you pay in Nigerian Naira.</p>
                  </div>
                  <div className="border-l-4 border-white/20 pl-6">
                    <h4 className="text-xl font-black mb-2 uppercase tracking-tight">100% Satisfaction</h4>
                    <p className="text-white/70 font-bold text-sm leading-relaxed max-w-sm">Not satisfied with your purchase? Bring it back for a full refund. We prioritize trust over everything.</p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
            <div className="col-span-12 md:col-span-6 mt-12 md:mt-0 flex flex-col justify-center">
              <ScrollReveal className="bg-black/20 p-12 rounded-3xl border border-white/10 backdrop-blur-sm">
                <div className="grid grid-cols-2 gap-y-12 gap-x-8">
                  <div>
                    <p className="text-sm font-black uppercase text-bokku-yellow tracking-widest mb-1">Locations</p>
                    <p className="text-5xl font-black">27+</p>
                  </div>
                  <div>
                    <p className="text-sm font-black uppercase text-bokku-yellow tracking-widest mb-1">Community</p>
                    <p className="text-5xl font-black">77K+</p>
                  </div>
                  <div>
                    <p className="text-sm font-black uppercase text-bokku-yellow tracking-widest mb-1">Hours</p>
                    <p className="text-5xl font-black">12h</p>
                  </div>
                  <div>
                    <p className="text-sm font-black uppercase text-bokku-yellow tracking-widest mb-1">Savings</p>
                    <p className="text-5xl font-black">₪0</p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 6. STORE LOCATOR SECTION */}
      <section id="stores" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 text-black">
          <div className="mb-16">
            <ScrollReveal>
              <h2 className="text-4xl italic mb-4">Find Your Store 📍</h2>
              <div className="h-1.5 w-32 bg-bokku-red mb-8"></div>
              <div className="flex flex-wrap gap-3">
                <span className="bg-black text-white px-4 py-2 rounded text-[10px] font-black uppercase tracking-widest">Lagos Mainland</span>
                <span className="bg-gray-200 text-gray-500 px-4 py-2 rounded text-[10px] font-black uppercase tracking-widest hover:bg-gray-300 transition-colors">Island</span>
                <span className="bg-gray-200 text-gray-500 px-4 py-2 rounded text-[10px] font-black uppercase tracking-widest hover:bg-gray-300 transition-colors">Ogun State</span>
              </div>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {LOCATIONS.map((store, idx) => (
              <ScrollReveal key={store.name} className={`delay-${idx * 50}`}>
                <div className="bg-white p-6 rounded-xl border border-gray-100 flex flex-col justify-between h-full shadow-sm hover:shadow-xl transition-all">
                  <div className={`w-full h-1 mb-6 rounded ${idx === 0 ? 'bg-bokku-yellow' : 'bg-gray-200 opacity-30'}`}></div>
                  <div>
                    <h3 className="text-sm font-black uppercase mb-1 leading-tight">{store.name}</h3>
                    <p className="text-[11px] font-bold text-gray-500 italic mb-4">{store.address}</p>
                  </div>
                  <div className="flex flex-col gap-4">
                    <p className="text-[10px] font-black text-gray-400 flex items-center gap-2">
                       <Clock className="w-3 h-3" /> MON–SUN / 9AM–9PM
                    </p>
                    <a 
                      href={`https://www.google.com/maps/search/Bokku+Mart+${store.name.split(' ').join('+')}`} 
                      className="text-center py-2 bg-black text-white text-[10px] font-black uppercase tracking-widest rounded hover:bg-bokku-red transition-all"
                    >
                      Directions
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            ))}
            <div className="bg-bokku-red/5 p-6 rounded-xl border border-dashed border-bokku-red/20 flex flex-col items-center justify-center text-center">
              <span className="text-3xl mb-4">📍</span>
              <p className="text-[11px] font-black uppercase tracking-widest text-bokku-red">27+ Stores and Counting</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. ABOUT BOKKU SECTION */}
      <section id="about" className="py-24 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="editorial-grid md:grid">
            <div className="col-span-12 md:col-span-5 relative">
              <ScrollReveal className="relative z-10">
                <h2 className="text-6xl mb-12">Quality for <br /><span className="text-bokku-red underline decoration-bokku-yellow decoration-8 underline-offset-8 italic">Everyone</span></h2>
                <div className="space-y-6 text-gray-600 font-bold text-base leading-relaxed">
                  <p>Bokku is more than a store. We are a promise to the Nigerian family that quality doesn't have to be expensive.</p>
                  <p>Our hard-discount model eliminates waste, fancy packaging, and middle-man markups to ensure you get the lowest price possible in all of Lagos.</p>
                </div>
                <div className="mt-12 flex gap-4 items-center p-4 bg-gray-50 rounded-2xl w-fit">
                  <div className="w-12 h-12 bg-bokku-red rounded-full flex items-center justify-center font-black text-white italic">b!</div>
                  <div className="text-xs font-black uppercase tracking-widest text-gray-400">Founded Lagos, 2022</div>
                </div>
              </ScrollReveal>
              {/* Vertical Editorial Text */}
              <div className="absolute right-0 top-0 h-full hidden lg:flex items-center">
                <span className="transform rotate-90 text-8xl font-black opacity-[0.03] select-none uppercase tracking-widest whitespace-nowrap">HARD DISCOUNT RETAIL</span>
              </div>
            </div>
            <div className="col-span-12 md:col-span-7 mt-12 md:mt-0 flex gap-4">
               {/* Editorial Photo Style Grid */}
               <div className="grid grid-cols-2 gap-4 w-full">
                  <div className="aspect-[4/5] bg-gray-100 rounded-3xl overflow-hidden grayscale">
                    <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=600" className="object-cover w-full h-full" alt="Store" />
                  </div>
                  <div className="flex flex-col gap-4">
                    <div className="aspect-square bg-bokku-yellow rounded-3xl p-8 flex flex-col justify-end text-black">
                      <p className="text-5xl font-black italic tracking-tighter mb-2">Treos!</p>
                      <p className="text-xs font-black uppercase tracking-widest opacity-60">Exclusive Bokku Bakery Brand</p>
                    </div>
                    <div className="aspect-square bg-gray-900 rounded-3xl p-8 flex flex-col justify-end text-white">
                      <p className="text-5xl font-black italic tracking-tighter mb-2 leading-none">9am - 9pm</p>
                      <p className="text-xs font-black uppercase tracking-widest opacity-60">Open Seven Days Weekly</p>
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. SOCIAL PROOF / INSTAGRAM FEED SECTION */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row justify-between items-center mb-16 gap-6">
            <ScrollReveal>
              <h2 className="text-3xl font-black italic lowercase tracking-tighter">@bokkumart community</h2>
            </ScrollReveal>
            <ScrollReveal>
              <div className="flex items-center gap-4 bg-white px-6 py-3 rounded-full border border-gray-200">
                <span className="text-lg font-black tracking-tighter italic text-bokku-red">77.4K</span>
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Nigeria-Wide Fans</span>
              </div>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <ScrollReveal key={i} className={`delay-${i * 50}`}>
                <div className="aspect-square bg-gray-200 rounded overflow-hidden grayscale hover:grayscale-0 transition-all cursor-pointer">
                   <img src={`https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=300&h=300&sig=${i}`} className="object-cover w-full h-full" alt="Post" />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. NEWSLETTER / DEALS ALERT */}
      <section className="py-24 bg-bokku-yellow">
        <div className="max-w-xl mx-auto px-4 text-center">
          <ScrollReveal>
            <h2 className="text-4xl font-black italic text-black mb-4 leading-none lowercase tracking-tighter">join the bokku list!</h2>
            <p className="text-sm font-bold text-black uppercase tracking-widest mb-12 opacity-80">Get the latest prices and new store alerts</p>
            
            <form className="flex flex-col sm:flex-row gap-2 uppercase" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="text" 
                placeholder="WA NUMBER OR EMAIL" 
                className="flex-1 bg-white border-2 border-black/10 px-6 py-4 rounded font-black text-sm tracking-widest focus:border-black outline-none transition-all placeholder:text-black/30"
              />
              <button className="bg-black text-white py-4 px-8 rounded font-black text-sm tracking-widest hover:bg-bokku-red hover:scale-105 transition-all">
                Alert Me
              </button>
            </form>
          </ScrollReveal>
        </div>
      </section>

      {/* 10. FOOTER */}
      <footer id="contact" className="bg-black text-white pt-24 pb-12 overflow-hidden relative">
        {/* Giant Logo Text Overlay */}
        <div className="absolute top-0 right-0 transform translate-x-1/4 -translate-y-1/2 select-none pointer-events-none opacity-[0.03]">
          <span className="text-[25rem] logo-italic">bokku!</span>
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row justify-between border-b border-white/10 pb-20 items-end gap-12">
            <div>
              <span className="text-6xl logo-italic text-bokku-red mb-8 block">bokku!</span>
              <div className="flex gap-4">
                <a href="#" className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center hover:bg-bokku-red hover:border-bokku-red transition-all"><Instagram className="w-5 h-5" /></a>
                <a href="#" className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center hover:bg-bokku-red hover:border-bokku-red transition-all"><Facebook className="w-5 h-5" /></a>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-12 sm:flex sm:gap-20">
              <div className="space-y-4">
                <p className="text-[10px] font-black uppercase tracking-widest text-bokku-yellow">Navigation</p>
                <ul className="space-y-2 text-xs font-bold uppercase opacity-60">
                   {navLinks.map(l => <li key={l.name}><a href={l.href} className="hover:opacity-100 transition-opacity">{l.name}</a></li>)}
                </ul>
              </div>
              <div className="space-y-4">
                <p className="text-[10px] font-black uppercase tracking-widest text-bokku-yellow">Legal</p>
                <ul className="space-y-2 text-xs font-bold uppercase opacity-60">
                   <li><a href="#">Privacy</a></li>
                   <li><a href="#">Terms</a></li>
                   <li><a href="#">Store Rules</a></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-12 text-[10px] font-black uppercase tracking-[0.2em] opacity-30 flex flex-col md:flex-row justify-between gap-4">
            <span>&copy; 2025 BOKKU MART NIGERIA</span>
            <span>NIGERIA'S FIRST HARD DISCOUNT RETAILER</span>
            <span>LAGOS / OGUN STATE / NGA</span>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <a 
        href="https://wa.me/2348000000000" 
        target="_blank" 
        rel="noreferrer"
        className="whatsapp-float fixed bottom-8 right-8 z-[60] bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all group"
      >
        <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white text-gray-800 font-black px-4 py-2 rounded-xl text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">Chat with Bokku! 💬</span>
        <MessageCircle className="w-8 h-8" />
      </a>
    </div>
  );
}
