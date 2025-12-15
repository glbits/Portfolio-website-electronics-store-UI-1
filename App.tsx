import React, { useState, useEffect, useRef } from 'react';
import { HashRouter, Routes, Route, Link, useNavigate, useParams, Navigate, useLocation } from 'react-router-dom';
import { 
  Menu, X, ShoppingBag, Phone, Mail, ChevronRight, Search, Filter, Cpu, Zap, Bolt, 
  Settings, Trash2, Edit2, Plus, MessageSquare, Send, MapPin, ShieldCheck,
  Lightbulb, Fan, Cable, ToggleRight, Wrench, Wifi, CheckCircle2, ArrowRight, Star,
  Loader2
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

import { db } from './services/dbService';
import { generateAIResponse } from './services/geminiService';
import { Product, Category, Enquiry, AdminStats } from './types';
import { CATEGORIES } from './constants';

// --- Helper Hooks ---

const usePageTitle = (title: string) => {
  useEffect(() => {
    document.title = `${title} | ElectroVault India`;
    window.scrollTo(0, 0);
  }, [title]);
};

// --- Constants & Assets ---

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  'Lighting': Lightbulb,
  'Fans': Fan,
  'Wiring': Cable,
  'Switches': ToggleRight,
  'Tools': Wrench,
  'Smart Home': Wifi
};

const THEME = {
  primary: 'bg-stone-900',
  primaryText: 'text-stone-900',
  accent: 'bg-orange-600',
  accentHover: 'hover:bg-orange-700',
  accentText: 'text-orange-600',
  surface: 'bg-white',
  surfaceWarm: 'bg-stone-100',
  border: 'border-stone-200',
  borderDark: 'border-stone-300'
};

// --- Shared Components ---

const LoadingSpinner: React.FC = () => (
  <div className="flex flex-col items-center justify-center py-20 gap-4">
    <Loader2 size={40} className="text-orange-600 animate-spin" />
    <span className="text-stone-500 font-medium text-sm animate-pulse">Connecting to server...</span>
  </div>
);

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [navSearch, setNavSearch] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (location.pathname !== '/') {
      navigate('/', { replace: true }); 
    }
  }, []); 

  const isActive = (path: string) => location.pathname === path 
    ? "text-orange-600 font-bold border-b-2 border-orange-600" 
    : "text-stone-600 hover:text-orange-600 font-medium transition-colors hover:bg-stone-50 rounded-md px-2";

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (navSearch.trim()) {
      navigate(`/products?search=${encodeURIComponent(navSearch)}`);
      setNavSearch('');
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-orange-200 selection:text-orange-900">
      <div className="bg-stone-900 text-stone-300 text-xs py-2 px-4 text-center tracking-wide">
        <span className="font-semibold text-orange-400">⚡ FESTIVE SALE:</span> Bulk discounts on Havells & Finolex wires. <Link to="/contact" className="underline hover:text-white">Call for Quote</Link>
      </div>
      
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-orange-500/20' : 'bg-white border-b border-stone-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <Link to="/" className="flex items-center gap-2 shrink-0 group">
              <div className="bg-stone-900 p-2.5 rounded-lg text-orange-500 group-hover:rotate-12 transition-transform duration-300 shadow-lg shadow-orange-500/10">
                <Zap size={24} fill="currentColor" />
              </div>
              <div className="flex flex-col -space-y-1">
                <span className="text-xl font-extrabold tracking-tight text-stone-900">ELECTRO<span className="text-orange-600">VAULT</span></span>
                <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Premium Electricals</span>
              </div>
            </Link>
            
            <div className="hidden md:flex space-x-6 items-center">
              <Link to="/" className={`py-1 ${isActive('/')}`}>Home</Link>
              <Link to="/products" className={`py-1 ${isActive('/products')}`}>Catalog</Link>
              <Link to="/contact" className={`py-1 ${isActive('/contact')}`}>Enquiry</Link>
            </div>

            {/* Desktop Search Bar */}
            <div className="hidden md:flex flex-1 max-w-sm mx-8 items-center group">
               <form onSubmit={handleSearch} className="relative w-full">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 group-focus-within:text-orange-500 transition-colors" size={18} />
                  <input 
                    type="text" 
                    placeholder="Search lights, wires, fans..." 
                    value={navSearch}
                    onChange={(e) => setNavSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-stone-100 border border-transparent focus:bg-white rounded-full text-sm focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 outline-none transition-all placeholder:text-stone-400 shadow-inner"
                  />
               </form>
            </div>

            <div className="flex items-center gap-3">
              <Link to="/admin" className="p-2.5 text-stone-400 hover:text-stone-900 hover:bg-stone-100 rounded-full transition-colors border border-transparent hover:border-stone-200" title="Admin Panel">
                <Settings size={20} />
              </Link>
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 text-stone-600">
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b-2 border-orange-500 px-4 py-6 space-y-4 shadow-xl absolute w-full top-full left-0">
            <form onSubmit={handleSearch} className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
                <input 
                  type="text" 
                  placeholder="What are you looking for?" 
                  value={navSearch}
                  onChange={(e) => setNavSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                />
            </form>
            <div className="space-y-2 flex flex-col font-medium">
              <Link to="/" onClick={() => setIsMenuOpen(false)} className="px-4 py-3 bg-stone-50 rounded-lg text-stone-800 hover:bg-orange-50 hover:text-orange-700">Home</Link>
              <Link to="/products" onClick={() => setIsMenuOpen(false)} className="px-4 py-3 bg-stone-50 rounded-lg text-stone-800 hover:bg-orange-50 hover:text-orange-700">Full Catalog</Link>
              <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="px-4 py-3 bg-stone-50 rounded-lg text-stone-800 hover:bg-orange-50 hover:text-orange-700">Bulk Enquiry</Link>
              <Link to="/admin" onClick={() => setIsMenuOpen(false)} className="px-4 py-3 bg-stone-50 rounded-lg text-stone-800 hover:bg-orange-50 hover:text-orange-700">Admin Login</Link>
            </div>
          </div>
        )}
      </nav>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-stone-900 text-stone-400 pt-16 pb-8 border-t-4 border-orange-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                 <div className="bg-orange-600 p-1.5 rounded text-white">
                   <Zap size={18} fill="currentColor" />
                 </div>
                 <span className="text-xl font-bold text-stone-100">ElectroVault</span>
              </div>
              <p className="text-sm leading-relaxed max-w-xs">
                Your trusted local partner for genuine electrical components. ISI marked wiring, energy-efficient lighting, and industrial-grade tools.
              </p>
              <div className="flex gap-4 pt-2">
                <a href="#" className="w-8 h-8 rounded-full bg-stone-800 flex items-center justify-center hover:bg-orange-600 hover:text-white transition-colors"><Mail size={14}/></a>
                <a href="#" className="w-8 h-8 rounded-full bg-stone-800 flex items-center justify-center hover:bg-orange-600 hover:text-white transition-colors"><Phone size={14}/></a>
              </div>
            </div>
            
            <div>
              <h3 className="text-white font-bold mb-6 tracking-wide uppercase text-sm">Shop Catalog</h3>
              <ul className="space-y-3 text-sm">
                <li><Link to="/products?category=Wiring" className="hover:text-orange-500 transition-colors">House Wiring</Link></li>
                <li><Link to="/products?category=Lighting" className="hover:text-orange-500 transition-colors">LED Lighting</Link></li>
                <li><Link to="/products?category=Switches" className="hover:text-orange-500 transition-colors">Modular Switches</Link></li>
                <li><Link to="/products?category=Fans" className="hover:text-orange-500 transition-colors">Fans & Ventilation</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold mb-6 tracking-wide uppercase text-sm">Customer Care</h3>
              <ul className="space-y-3 text-sm">
                <li><Link to="/contact" className="hover:text-orange-500 transition-colors">Request Quote</Link></li>
                <li><Link to="/contact" className="hover:text-orange-500 transition-colors">Track Order</Link></li>
                <li><Link to="/privacy" className="hover:text-orange-500 transition-colors">Privacy Policy</Link></li>
                <li><Link to="/contact" className="hover:text-orange-500 transition-colors">Returns & Warranty</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold mb-6 tracking-wide uppercase text-sm">Visit Us</h3>
              <address className="not-italic text-sm space-y-3">
                <p className="flex items-start gap-2">
                  <MapPin size={16} className="mt-0.5 text-orange-600 shrink-0"/>
                  <span>123 MG Road, Indiranagar<br/>Bengaluru, Karnataka 560038</span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone size={16} className="text-orange-600 shrink-0"/>
                  <span>+91 98765 43210</span>
                </p>
                <p className="flex items-center gap-2">
                  <Mail size={16} className="text-orange-600 shrink-0"/>
                  <span>sales@electrovault.in</span>
                </p>
              </address>
            </div>
          </div>
          
          <div className="pt-8 border-t border-stone-800 text-center text-xs flex flex-col md:flex-row justify-between items-center gap-4">
            <p>&copy; {new Date().getFullYear()} ElectroVault India Pvt. Ltd. All genuine rights reserved.</p>
            <p className="text-stone-600">Handcrafted for quality.</p>
          </div>
        </div>
      </footer>
      <AIChatWidget />
    </div>
  );
};

const AIChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'model', content: string}[]>([
    { role: 'model', content: 'Namaste! I\'m Volt. Looking for a specific wire gauge or LED wattage?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    // Fetch products asynchronously for context
    const products = await db.getProducts();
    const response = await generateAIResponse(userMsg, products, messages);

    setMessages(prev => [...prev, { role: 'model', content: response }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-stone-900 hover:bg-orange-600 text-white p-4 rounded-full shadow-xl shadow-stone-900/30 transition-all hover:scale-110 flex items-center justify-center border-2 border-white/10"
        >
          <MessageSquare size={24} fill="currentColor" className="text-orange-500 hover:text-white transition-colors" />
        </button>
      )}

      {isOpen && (
        <div className="bg-white rounded-2xl shadow-2xl w-80 md:w-96 flex flex-col border border-stone-200 overflow-hidden ring-1 ring-stone-900/5" style={{height: '500px'}}>
          <div className="bg-stone-900 text-white p-4 flex justify-between items-center border-b-2 border-orange-500">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-stone-800 rounded-full flex items-center justify-center border border-stone-700">
                <Zap size={16} className="text-orange-500" fill="currentColor"/>
              </div>
              <div>
                <h3 className="font-bold text-sm">Volt Assistant</h3>
                <p className="text-[10px] text-stone-400 flex items-center gap-1"><span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> Online</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:text-orange-400 transition-colors"><X size={20} /></button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-stone-50">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] px-4 py-3 text-sm shadow-sm ${
                  m.role === 'user' 
                    ? 'bg-orange-600 text-white rounded-2xl rounded-br-none' 
                    : 'bg-white border border-stone-200 text-stone-700 rounded-2xl rounded-bl-none'
                }`}>
                  {m.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-stone-200 text-stone-500 rounded-2xl rounded-bl-none px-4 py-3 text-sm shadow-sm flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-stone-400 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-stone-400 rounded-full animate-bounce delay-75"></div>
                  <div className="w-1.5 h-1.5 bg-stone-400 rounded-full animate-bounce delay-150"></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-3 bg-white border-t border-stone-100 flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about products..."
              className="flex-1 bg-stone-100 border-0 rounded-full px-4 py-2 text-sm focus:ring-2 focus:ring-orange-500 outline-none placeholder:text-stone-400"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading}
              className="bg-stone-900 text-white p-2.5 rounded-full hover:bg-orange-600 disabled:opacity-50 transition-colors"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// --- Pages ---

const PrivacyPolicy: React.FC = () => {
  usePageTitle('Privacy Policy');
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-extrabold mb-8 text-stone-900 tracking-tight">Privacy Policy</h1>
      <div className="prose prose-stone prose-lg bg-white p-8 rounded-2xl border border-stone-200 shadow-sm">
        <p className="mb-4">At ElectroVault India, we prioritize your privacy. This brief policy outlines how we handle your data.</p>
        <h3 className="text-xl font-bold mb-2 text-stone-800">Data Collection</h3>
        <p className="mb-4">We only collect information you voluntarily provide via our contact forms (Name, Email, Message) to respond to your enquiries.</p>
        <h3 className="text-xl font-bold mb-2 text-stone-800">Cookies & Storage</h3>
        <p className="mb-4">We use local storage on your device to manage the shopping cart and session preferences. No personal data is tracked across third-party sites.</p>
        <h3 className="text-xl font-bold mb-2 text-stone-800">Contact Us</h3>
        <p>If you have questions, email us at <a href="mailto:privacy@electrovault.in" className="text-orange-600 hover:underline">privacy@electrovault.in</a></p>
      </div>
    </div>
  );
};

const Home: React.FC = () => {
  usePageTitle('Home');
  const [featured, setFeatured] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const all = await db.getProducts();
        setFeatured(all.filter(p => p.featured).slice(0, 3));
      } catch (e) {
        console.error("Failed to load featured products", e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="space-y-0">
      {/* Hero */}
      <section className="relative bg-stone-900 text-white overflow-hidden">
        {/* Abstract Schematic Background */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
            backgroundImage: `radial-gradient(#fb923c 1px, transparent 1px), radial-gradient(#fb923c 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
            backgroundPosition: '0 0, 20px 20px'
        }}></div>
        <div className="absolute inset-0 bg-gradient-to-r from-stone-900 via-stone-900/95 to-transparent z-10"></div>
        <div className="absolute right-0 top-0 bottom-0 w-1/2 bg-[url('https://images.unsplash.com/photo-1621905251189-08b95d63329f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80')] bg-cover bg-center opacity-40 mix-blend-overlay"></div>
        
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 flex flex-col justify-center min-h-[600px]">
          <div className="max-w-2xl slide-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-900/30 border border-orange-500/30 text-orange-400 text-xs font-bold uppercase tracking-wider mb-6">
              <Star size={12} fill="currentColor" /> Since 2010 • Authorized Dealer
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-[1.1]">
              Quality Wiring <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">For Indian Homes</span>
            </h1>
            <p className="text-lg md:text-xl text-stone-300 max-w-xl mb-10 leading-relaxed">
              We supply genuine, ISI-marked electrical components. From industrial cables to smart home lighting, get safety delivered to your doorstep.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/products" className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg shadow-orange-600/30 flex items-center gap-2 hover:-translate-y-1">
                View Catalog <ArrowRight size={20} />
              </Link>
              <Link to="/contact" className="bg-stone-800 hover:bg-stone-700 text-white px-8 py-4 rounded-xl font-bold transition-all border border-stone-600 hover:border-stone-500 flex items-center gap-2 hover:-translate-y-1">
                <Phone size={20} /> Bulk Enquiry
              </Link>
            </div>
            
            <div className="mt-12 flex items-center gap-8 text-sm font-medium text-stone-400">
               <div className="flex items-center gap-2"><CheckCircle2 size={16} className="text-green-500"/> GST Invoice</div>
               <div className="flex items-center gap-2"><CheckCircle2 size={16} className="text-green-500"/> Genuine Parts</div>
               <div className="flex items-center gap-2"><CheckCircle2 size={16} className="text-green-500"/> Fast Delivery</div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-stone-900 mb-3">Our Collections</h2>
            <div className="h-1 w-16 bg-orange-500 mx-auto rounded-full"></div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {CATEGORIES.map(cat => {
            const Icon = CATEGORY_ICONS[cat];
            return (
              <Link key={cat} to={`/products?category=${cat}`} className="group bg-white p-8 rounded-2xl shadow-sm border border-stone-200 hover:border-orange-500 hover:shadow-xl hover:shadow-orange-500/10 transition-all duration-300 text-center flex flex-col items-center gap-4 hover:-translate-y-1">
                <div className="bg-stone-100 w-16 h-16 rounded-full flex items-center justify-center overflow-hidden border border-stone-100 group-hover:border-orange-300 group-hover:bg-orange-50 transition-all duration-300 shadow-inner">
                  <Icon size={32} className="text-stone-500 group-hover:text-orange-600 transition-colors duration-300" />
                </div>
                <span className="font-bold text-stone-700 group-hover:text-stone-900">{cat}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-stone-100/50 py-20 border-y border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <div>
               <h2 className="text-3xl font-extrabold text-stone-900">Featured Items</h2>
               <p className="text-stone-500 mt-2">Handpicked bestsellers for this month.</p>
            </div>
            <Link to="/products" className="text-orange-600 font-bold hover:text-orange-700 flex items-center gap-1 hover:underline decoration-2 underline-offset-4">
              View All <ChevronRight size={20} />
            </Link>
          </div>
          {loading ? (
            <LoadingSpinner />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featured.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
      
      {/* Brand Trust Section */}
      <section className="py-20 bg-stone-900 text-stone-300 text-center">
         <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-white mb-8">Why Thousands Trust ElectroVault</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               <div className="p-6 rounded-2xl bg-stone-800/50 border border-stone-700">
                  <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">1</div>
                  <h3 className="text-white font-bold mb-2">Authorized Distributors</h3>
                  <p className="text-sm">Direct partnerships with Havells, Philips, and Anchor ensure 100% authenticity.</p>
               </div>
               <div className="p-6 rounded-2xl bg-stone-800/50 border border-stone-700">
                  <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">2</div>
                  <h3 className="text-white font-bold mb-2">Expert Consultation</h3>
                  <p className="text-sm">Not sure what gauge wire to use? Our team helps you pick the right specs.</p>
               </div>
               <div className="p-6 rounded-2xl bg-stone-800/50 border border-stone-700">
                  <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">3</div>
                  <h3 className="text-white font-bold mb-2">Easy Returns</h3>
                  <p className="text-sm">Project leftover? Return unused, sealed boxes within 7 days for credit.</p>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
};

const ProductCard: React.FC<{ product: Product }> = ({ product }) => (
  <Link to={`/product/${product.id}`} className="group bg-white rounded-2xl border border-stone-200 overflow-hidden hover:border-orange-500/50 hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-all duration-300 flex flex-col h-full hover:-translate-y-1 relative">
    <div className="aspect-square bg-stone-50 relative overflow-hidden border-b border-stone-100 p-8">
      <img src={product.images[0]} alt={product.title} className="object-contain w-full h-full group-hover:scale-110 transition-transform duration-500 mix-blend-multiply" />
      
      {/* Stock Badges */}
      {product.stock < 10 && product.stock > 0 && (
        <span className="absolute top-3 right-3 bg-amber-100 text-amber-800 text-[10px] px-2 py-1 rounded-sm font-bold uppercase tracking-wide border border-amber-200">
          Low Stock
        </span>
      )}
      {product.stock === 0 && (
        <span className="absolute top-3 right-3 bg-red-100 text-red-800 text-[10px] px-2 py-1 rounded-sm font-bold uppercase tracking-wide border border-red-200">
          Sold Out
        </span>
      )}
      {product.stock >= 10 && (
        <span className="absolute top-3 right-3 bg-green-100 text-green-800 text-[10px] px-2 py-1 rounded-sm font-bold uppercase tracking-wide border border-green-200">
          In Stock
        </span>
      )}
    </div>
    <div className="p-5 flex-1 flex flex-col">
      <div className="flex justify-between items-start mb-2">
        <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">{product.category}</span>
        {product.featured && <Star size={12} className="text-orange-400 fill-orange-400" />}
      </div>
      <h3 className="text-lg font-bold text-stone-900 mb-2 leading-tight group-hover:text-orange-600 transition-colors">{product.title}</h3>
      <p className="text-stone-500 text-sm line-clamp-2 mb-4 flex-1">{product.description}</p>
      <div className="pt-4 border-t border-stone-100 flex items-center justify-between mt-auto">
        <span className="text-xl font-extrabold text-stone-900">₹{product.price.toLocaleString('en-IN')}</span>
        <span className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center text-stone-400 group-hover:bg-orange-600 group-hover:text-white transition-all">
          <ArrowRight size={16} />
        </span>
      </div>
    </div>
  </Link>
);

const Products: React.FC = () => {
  usePageTitle('Catalog');
  const [products, setProducts] = useState<Product[]>([]);
  const [filtered, setFiltered] = useState<Product[]>([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string>('All');
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  
  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      try {
        const data = await db.getProducts();
        setProducts(data);
      } catch (e) {
        console.error("Backend error", e);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  // Handle URL params for category and search
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const catParam = params.get('category');
    const searchParam = params.get('search');
    
    if (catParam) {
      setCategory(catParam);
    } else {
      setCategory('All');
    }

    if (searchParam) {
      setSearch(searchParam);
    } else {
      setSearch('');
    }
  }, [location.search]);

  useEffect(() => {
    let result = products;
    if (category !== 'All') {
      result = result.filter(p => p.category === category);
    }
    if (search) {
      result = result.filter(p => p.title.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase()));
    }
    setFiltered(result);
  }, [products, category, search]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-6 border-b border-stone-200 pb-8">
        <div>
           <h1 className="text-4xl font-extrabold text-stone-900 tracking-tight">Our Catalog</h1>
           <p className="text-stone-500 mt-2 max-w-xl">Browse our extensive range of high-quality electrical components. Can't find something? Call us.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
          <div className="relative group flex-1 sm:flex-initial">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 group-focus-within:text-orange-500 transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search products..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 pr-4 py-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none w-full sm:w-64 bg-white shadow-sm"
            />
          </div>
          <div className="relative flex-1 sm:flex-initial">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
            <select 
              value={category} 
              onChange={(e) => setCategory(e.target.value)}
              className="pl-10 pr-10 py-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none appearance-none bg-white w-full sm:w-48 shadow-sm text-stone-700 font-medium cursor-pointer hover:border-orange-400 transition-colors"
            >
              <option value="All">All Categories</option>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-stone-400">
               <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
          </div>
        </div>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : filtered.length === 0 ? (
        <div className="text-center py-32 bg-stone-50 rounded-2xl border-2 border-dashed border-stone-200">
          <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-6">
             <Search size={32} className="text-stone-300" />
          </div>
          <h3 className="text-xl font-bold text-stone-900 mb-2">No matches found</h3>
          <p className="text-stone-500 max-w-sm mx-auto">We couldn't find exactly what you're looking for. Try broader keywords or browse by category.</p>
          <button onClick={() => {setSearch(''); setCategory('All');}} className="mt-6 text-orange-600 font-bold hover:underline">Clear all filters</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filtered.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
};

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | undefined>(undefined);
  const [activeImg, setActiveImg] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      if (id) {
        const p = await db.getProductById(id);
        setProduct(p);
        if (p) document.title = `${p.title} | ElectroVault`;
      }
      setLoading(false);
    }
    fetch();
  }, [id]);

  if (loading) return <div className="h-[60vh] flex items-center justify-center"><LoadingSpinner /></div>;
  if (!product) return <div className="p-24 text-center text-stone-500 font-medium">Product not found.</div>;

  const whatsappMessage = `Hi ElectroVault, I'm interested in ${product.title} (ID: ${product.id}). Is it available for pickup/delivery?`;
  const whatsappLink = `https://wa.me/919876543210?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <nav className="mb-8 flex items-center gap-2 text-sm text-stone-500">
         <Link to="/products" className="hover:text-orange-600">Catalog</Link>
         <ChevronRight size={14} />
         <span className="text-stone-900 font-medium truncate">{product.title}</span>
      </nav>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white p-6 md:p-10 rounded-3xl shadow-sm border border-stone-200">
        {/* Gallery */}
        <div className="space-y-4">
          <div className="aspect-square bg-stone-50 rounded-2xl overflow-hidden border border-stone-100 p-8 flex items-center justify-center relative group">
            <img src={product.images[activeImg]} alt={product.title} className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded text-xs font-mono text-stone-500 border border-stone-200">
               ID: {product.id}
            </div>
          </div>
          <div className="grid grid-cols-4 gap-4">
            {product.images.map((img, idx) => (
              <button 
                key={idx} 
                onClick={() => setActiveImg(idx)}
                className={`aspect-square rounded-xl overflow-hidden border-2 p-2 bg-stone-50 ${activeImg === idx ? 'border-orange-500 ring-2 ring-orange-500/20' : 'border-stone-100 hover:border-stone-300'}`}
              >
                <img src={img} alt="" className="w-full h-full object-contain mix-blend-multiply" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <div className="mb-auto">
            <span className="text-orange-600 font-bold uppercase tracking-wider text-xs mb-2 block">{product.category}</span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-stone-900 mb-4 leading-tight">{product.title}</h1>
            
            <div className="flex items-end gap-4 mb-8 pb-8 border-b border-stone-100">
              <span className="text-4xl font-extrabold text-stone-900">₹{product.price.toLocaleString('en-IN')}</span>
              <div className="mb-2">
                 <span className={`px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wide border ${product.stock > 0 ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-700 border-red-200'}`}>
                    {product.stock > 0 ? `${product.stock} Units In Stock` : 'Currently Out of Stock'}
                 </span>
              </div>
            </div>
            
            <div className="prose prose-stone mb-8">
               <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wide mb-2">Product Description</h3>
               <p className="text-stone-600 leading-relaxed">{product.description}</p>
            </div>
            
            <div className="bg-stone-50 rounded-xl p-6 border border-stone-200 mb-8">
              <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wide mb-4 flex items-center gap-2">
                <Bolt size={16} className="text-orange-500"/> Technical Specifications
              </h3>
              <div className="grid grid-cols-2 gap-y-4 gap-x-8 text-sm">
                {Object.entries(product.specs).map(([key, val]) => (
                  <div key={key} className="flex flex-col">
                    <span className="text-stone-400 text-xs uppercase font-semibold">{key}</span>
                    <span className="text-stone-900 font-bold font-mono">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <a 
              href={whatsappLink} 
              target="_blank" 
              rel="noreferrer"
              className="flex-1 bg-green-600 hover:bg-green-700 text-white text-center px-6 py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-green-600/20 hover:-translate-y-1"
            >
              <MessageSquare size={20} /> Buy via WhatsApp
            </a>
            <Link 
              to="/contact" 
              className="flex-1 bg-stone-900 hover:bg-stone-800 text-white text-center px-6 py-4 rounded-xl font-bold transition-all hover:-translate-y-1 shadow-lg shadow-stone-900/20"
            >
              Request Quote
            </Link>
          </div>
          <p className="text-center text-xs text-stone-400 mt-4 flex items-center justify-center gap-1">
            <ShieldCheck size={12} /> Official Warranty included with GST Invoice.
          </p>
        </div>
      </div>
    </div>
  );
};

const Contact: React.FC = () => {
  usePageTitle('Contact');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const newEnquiry: Enquiry = {
      id: Date.now().toString(),
      customerName: formData.name,
      customerEmail: formData.email,
      message: formData.message,
      date: new Date().toISOString(),
      status: 'Pending'
    };
    await db.addEnquiry(newEnquiry);
    setIsSubmitting(false);
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h1 className="text-4xl font-extrabold text-stone-900 mb-4 tracking-tight">Let's Discuss Your Project</h1>
        <p className="text-lg text-stone-500">Building a new home or renovating an office? Get a custom quote for bulk electrical supplies. We offer special rates for contractors.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 bg-white rounded-3xl p-2 md:p-8 shadow-xl shadow-stone-200/50 border border-stone-100">
        {/* Contact Info Sidebar */}
        <div className="md:col-span-5 bg-stone-900 text-stone-300 rounded-2xl p-8 relative overflow-hidden flex flex-col justify-between min-h-[400px]">
           <div className="absolute top-0 right-0 p-12 bg-orange-500/20 blur-3xl rounded-full -mr-10 -mt-10"></div>
           
           <div>
             <h3 className="text-2xl font-bold text-white mb-8">Contact Information</h3>
             <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                    <Phone size={20} className="text-orange-500" />
                  </div>
                  <div>
                    <p className="text-white font-medium">Phone</p>
                    <p className="text-sm">+91 98765 43210</p>
                    <p className="text-xs text-stone-500 mt-1">Mon-Sat, 9am - 8pm</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                    <Mail size={20} className="text-orange-500" />
                  </div>
                  <div>
                    <p className="text-white font-medium">Email</p>
                    <p className="text-sm">sales@electrovault.in</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                    <MapPin size={20} className="text-orange-500" />
                  </div>
                  <div>
                    <p className="text-white font-medium">Store Location</p>
                    <p className="text-sm">123 MG Road, Indiranagar<br/>Bengaluru, Karnataka 560038</p>
                  </div>
                </div>
             </div>
           </div>
           
           <div className="mt-12 pt-8 border-t border-white/10">
             <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 hover:bg-orange-600 flex items-center justify-center transition-colors text-white"><span className="sr-only">Facebook</span>f</a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 hover:bg-orange-600 flex items-center justify-center transition-colors text-white"><span className="sr-only">Twitter</span>t</a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 hover:bg-orange-600 flex items-center justify-center transition-colors text-white"><span className="sr-only">Instagram</span>i</a>
             </div>
           </div>
        </div>

        {/* Form */}
        <div className="md:col-span-7 p-4 md:p-8">
          {submitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-8 bg-green-50 rounded-2xl border border-green-100">
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6 shadow-sm">
                <CheckCircle2 size={40} />
              </div>
              <h3 className="text-2xl font-bold text-stone-900 mb-2">Enquiry Received!</h3>
              <p className="text-stone-600 max-w-xs mx-auto">Thank you for contacting us. One of our sales engineers will get back to you within 24 hours.</p>
              <button onClick={() => setSubmitted(false)} className="mt-8 text-orange-600 font-bold hover:underline">Send another message</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-700">Full Name</label>
                  <input 
                    required 
                    type="text" 
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-700">Email Address</label>
                  <input 
                    required 
                    type="email" 
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-stone-700">Project Details / Message</label>
                <textarea 
                  required 
                  rows={5}
                  placeholder="I need a quote for house wiring materials..."
                  value={formData.message}
                  onChange={e => setFormData({...formData, message: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all resize-none" 
                ></textarea>
              </div>
              <button type="submit" disabled={isSubmitting} className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-orange-600/20 hover:-translate-y-1 disabled:opacity-50 flex items-center justify-center gap-2">
                {isSubmitting ? (
                  <>
                    <Loader2 className="animate-spin" size={20} /> Sending...
                  </>
                ) : 'Send Enquiry'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

// --- Admin ---

const AdminLogin: React.FC<{ onLogin: () => void }> = ({ onLogin }) => {
  usePageTitle('Admin Login');
  const [pass, setPass] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const correctPass = 'admin123'; 
    if (pass === correctPass) onLogin();
    else setError(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-100 px-4">
      <form onSubmit={handleSubmit} className="bg-white p-10 rounded-3xl shadow-xl w-full max-w-md border border-stone-200">
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 bg-stone-900 rounded-2xl flex items-center justify-center text-orange-500 shadow-lg">
             <ShieldCheck size={32} />
          </div>
        </div>
        <h2 className="text-2xl font-bold mb-2 text-center text-stone-900">Store Management</h2>
        <p className="text-stone-500 text-center mb-8 text-sm">Please enter your secure access key.</p>
        
        <div className="space-y-4">
           <input 
            type="password" 
            placeholder="Password" 
            value={pass}
            onChange={e => setPass(e.target.value)}
            className="w-full p-4 bg-stone-50 border border-stone-200 rounded-xl outline-none focus:ring-2 focus:ring-stone-900 transition-all text-center tracking-widest"
          />
          {error && <p className="text-red-500 text-sm text-center font-medium bg-red-50 p-2 rounded-lg">Access Denied.</p>}
          <button type="submit" className="w-full bg-stone-900 hover:bg-stone-800 text-white py-4 rounded-xl font-bold transition-all shadow-lg shadow-stone-900/20">Login to Dashboard</button>
        </div>
      </form>
    </div>
  );
};

const AdminDashboard: React.FC = () => {
  usePageTitle('Dashboard');
  const [products, setProducts] = useState<Product[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [stats, setStats] = useState<AdminStats>({ totalProducts: 0, totalValue: 0, lowStock: 0 });
  const [isEditing, setIsEditing] = useState<string | null>(null); // 'new' or ID
  const [editForm, setEditForm] = useState<Partial<Product>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    refreshData();
  }, []);

  const refreshData = async () => {
    setLoading(true);
    const p = await db.getProducts();
    const e = await db.getEnquiries();
    const s = await db.getStats();
    setProducts(p);
    setEnquiries(e);
    setStats(s);
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      await db.deleteProduct(id);
      refreshData();
    }
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const product: Product = {
      id: editForm.id || `SKU-${Date.now()}`,
      title: editForm.title || '',
      category: editForm.category as Category || 'Tools',
      price: Number(editForm.price) || 0,
      description: editForm.description || '',
      specs: typeof editForm.specs === 'string' ? JSON.parse(editForm.specs) : (editForm.specs || {}),
      images: editForm.images?.length ? editForm.images : ['https://picsum.photos/600/600'],
      stock: Number(editForm.stock) || 0,
      featured: editForm.featured || false
    };

    if (isEditing === 'new') {
      await db.addProduct(product);
    } else {
      await db.updateProduct(product);
    }
    setIsEditing(null);
    setEditForm({});
    refreshData();
  };

  if (isEditing) {
    return (
      <div className="fixed inset-0 bg-stone-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-2xl w-full max-w-2xl p-8 max-h-[90vh] overflow-y-auto shadow-2xl border border-stone-200">
          <div className="flex justify-between items-center mb-6 border-b border-stone-100 pb-4">
             <h2 className="text-2xl font-bold text-stone-900">{isEditing === 'new' ? 'New Inventory Item' : 'Edit Item'}</h2>
             <button onClick={() => setIsEditing(null)} className="p-2 hover:bg-stone-100 rounded-full"><X size={20}/></button>
          </div>
          <form onSubmit={handleSaveProduct} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-stone-500 uppercase">Product Name</label>
                <input 
                  placeholder="e.g. 9W LED Bulb" 
                  value={editForm.title || ''} 
                  onChange={e => setEditForm({...editForm, title: e.target.value})} 
                  className="w-full p-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" required
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-stone-500 uppercase">Category</label>
                <select 
                  value={editForm.category || 'Tools'} 
                  onChange={e => setEditForm({...editForm, category: e.target.value as Category})}
                  className="w-full p-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none bg-white"
                >
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-stone-500 uppercase">Price (INR)</label>
                <input 
                  type="number" step="0.01" placeholder="0.00" 
                  value={editForm.price || ''} 
                  onChange={e => setEditForm({...editForm, price: Number(e.target.value)})} 
                  className="w-full p-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" required
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-stone-500 uppercase">Stock Qty</label>
                <input 
                  type="number" placeholder="0" 
                  value={editForm.stock || ''} 
                  onChange={e => setEditForm({...editForm, stock: Number(e.target.value)})} 
                  className="w-full p-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" required
                />
              </div>
            </div>
            <div className="space-y-1">
               <label className="text-xs font-bold text-stone-500 uppercase">Description</label>
               <textarea 
                placeholder="Product details..." 
                value={editForm.description || ''} 
                onChange={e => setEditForm({...editForm, description: e.target.value})} 
                className="w-full p-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none h-24 resize-none" required
              />
            </div>
            <div className="space-y-1">
               <label className="text-xs font-bold text-stone-500 uppercase">Specs (JSON)</label>
               <textarea 
                  placeholder='{"Voltage": "220V", "Warranty": "1 Year"}'
                  value={JSON.stringify(editForm.specs || {}, null, 2)}
                  onChange={e => {
                    try {
                      const parsed = JSON.parse(e.target.value);
                      setEditForm({...editForm, specs: parsed});
                    } catch (err) {
                      // Allow typing
                    }
                  }}
                  className="w-full p-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none font-mono text-xs h-32 bg-stone-50"
               />
            </div>
            
            <div className="flex items-center gap-2 pt-2">
               <input 
                 type="checkbox" 
                 id="featured"
                 checked={editForm.featured || false}
                 onChange={e => setEditForm({...editForm, featured: e.target.checked})}
                 className="w-5 h-5 accent-orange-600 rounded"
               />
               <label htmlFor="featured" className="text-sm font-medium text-stone-700">Mark as Featured Product</label>
            </div>

            <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-stone-100">
              <button type="button" onClick={() => setIsEditing(null)} className="px-6 py-3 text-stone-600 hover:bg-stone-100 rounded-xl font-bold transition-colors">Cancel</button>
              <button type="submit" className="px-6 py-3 bg-stone-900 text-white rounded-xl font-bold hover:bg-orange-600 transition-colors shadow-lg">Save Item</button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  if (loading) {
     return <div className="max-w-7xl mx-auto px-4 py-32"><LoadingSpinner /></div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-extrabold text-stone-900 tracking-tight">Admin Dashboard</h1>
          <p className="text-stone-500 text-sm mt-1">Manage inventory and view enquiry status.</p>
        </div>
        <button 
          onClick={() => { setEditForm({ specs: {} }); setIsEditing('new'); }} 
          className="bg-orange-600 text-white px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-orange-700 font-bold shadow-lg shadow-orange-600/20 transition-all hover:-translate-y-1"
        >
          <Plus size={20} /> New Product
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200 flex flex-col justify-between h-32">
          <p className="text-stone-500 text-xs font-bold uppercase tracking-wider">Total Inventory</p>
          <p className="text-4xl font-extrabold text-stone-900">{stats.totalProducts} <span className="text-lg font-medium text-stone-400">Items</span></p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200 flex flex-col justify-between h-32">
          <p className="text-stone-500 text-xs font-bold uppercase tracking-wider">Stock Value</p>
          <p className="text-4xl font-extrabold text-stone-900">₹{stats.totalValue.toLocaleString('en-IN')}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200 flex flex-col justify-between h-32">
          <p className="text-stone-500 text-xs font-bold uppercase tracking-wider">Low Stock Alerts</p>
          <p className={`text-4xl font-extrabold ${stats.lowStock > 0 ? 'text-red-500' : 'text-green-500'}`}>{stats.lowStock}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Products Table */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-stone-200 overflow-hidden">
          <div className="p-6 border-b border-stone-200 bg-stone-50">
            <h3 className="font-bold text-lg text-stone-900">Inventory Management</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-white text-stone-500 font-bold uppercase text-xs border-b border-stone-200">
                <tr>
                  <th className="p-4 pl-6">Product</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Stock</th>
                  <th className="p-4 text-right pr-6">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {products.map(p => (
                  <tr key={p.id} className="hover:bg-stone-50 transition-colors">
                    <td className="p-4 pl-6 font-bold text-stone-900">{p.title}</td>
                    <td className="p-4 text-stone-500">{p.category}</td>
                    <td className="p-4 text-stone-900 font-mono">₹{p.price.toLocaleString('en-IN')}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded-md text-xs font-bold uppercase tracking-wide ${p.stock < 10 ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                        {p.stock}
                      </span>
                    </td>
                    <td className="p-4 pr-6 text-right flex justify-end gap-2">
                      <button onClick={() => { setEditForm(p); setIsEditing(p.id); }} className="p-2 text-stone-500 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-colors"><Edit2 size={16} /></button>
                      <button onClick={() => handleDelete(p.id)} className="p-2 text-stone-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={16} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Enquiries Feed */}
        <div className="bg-white rounded-2xl shadow-sm border border-stone-200 flex flex-col h-[600px]">
          <div className="p-6 border-b border-stone-200 bg-stone-50">
            <h3 className="font-bold text-lg text-stone-900">Recent Enquiries</h3>
          </div>
          <div className="p-4 space-y-4 overflow-y-auto flex-1 custom-scrollbar">
            {enquiries.length === 0 ? <p className="text-stone-400 text-sm text-center py-10 italic">No messages received yet.</p> : enquiries.map(e => (
              <div key={e.id} className="p-4 bg-stone-50 rounded-xl border border-stone-100 hover:border-orange-200 transition-colors group">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-bold text-sm text-stone-900">{e.customerName}</span>
                  <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wide">{new Date(e.date).toLocaleDateString()}</span>
                </div>
                <p className="text-xs text-stone-600 mb-3 line-clamp-3 bg-white p-2 rounded border border-stone-100 italic">"{e.message}"</p>
                <div className="flex gap-2 text-xs">
                   <a href={`mailto:${e.customerEmail}`} className="text-orange-600 font-bold hover:underline flex items-center gap-1">
                      <Mail size={12}/> Reply
                   </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Visual Analytics */}
      <div className="mt-8 bg-white p-8 rounded-2xl shadow-sm border border-stone-200">
         <h3 className="font-bold text-lg mb-8 text-stone-900">Stock Distribution</h3>
         <div className="h-72 w-full">
           <ResponsiveContainer width="100%" height="100%">
             <BarChart data={Object.entries(products.reduce((acc, p) => {
               acc[p.category] = (acc[p.category] || 0) + p.stock;
               return acc;
             }, {} as Record<string, number>)).map(([name, value]) => ({ name, value }))}>
               <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
               <XAxis dataKey="name" tick={{fontSize: 12, fill: '#78716c'}} axisLine={false} tickLine={false} />
               <YAxis tick={{fontSize: 12, fill: '#78716c'}} axisLine={false} tickLine={false} />
               <Tooltip 
                  cursor={{fill: '#f5f5f4'}}
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} 
               />
               <Bar dataKey="value" fill="#ea580c" radius={[4, 4, 0, 0]} barSize={40} />
             </BarChart>
           </ResponsiveContainer>
         </div>
      </div>
    </div>
  );
};

// --- App Container ---

const App: React.FC = () => {
  const [isAdmin, setIsAdmin] = useState(false);

  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route 
            path="/admin" 
            element={isAdmin ? <AdminDashboard /> : <AdminLogin onLogin={() => setIsAdmin(true)} />} 
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;