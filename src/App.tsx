import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Wrench,
  Cpu,
  Shield,
  Wind,
  Settings,
  Droplet,
  Paintbrush,
  Hammer,
  Briefcase,
  ShieldAlert,
  Sparkles,
  Sun,
  Star,
  MapPin,
  Phone,
  Mail,
  Clock,
  ThumbsUp,
  Award,
  CheckCircle2,
  ChevronUp,
  ExternalLink
} from 'lucide-react';

import { businessesData, BusinessDetails } from './data';
import ReviewCarousel from './components/ReviewCarousel';
import InteractiveMap from './components/InteractiveMap';
import BeforeAfterSlider from './components/BeforeAfterSlider';
import SymptomChecker from './components/SymptomChecker';
import QuoteForm from './components/QuoteForm';

// Dynamic Icon Mapper strictly resolving string names to real SVG components
function renderServiceIcon(iconName: string, className = "w-5 h-5") {
  switch (iconName) {
    case 'Cpu': return <Cpu className={className} />;
    case 'Wrench': return <Wrench className={className} />;
    case 'Shield': return <Shield className={className} />;
    case 'Wind': return <Wind className={className} />;
    case 'Settings': return <Settings className={className} />;
    case 'Droplet': return <Droplet className={className} />;
    case 'Paintbrush': return <Paintbrush className={className} />;
    case 'Hammer': return <Hammer className={className} />;
    case 'Briefcase': return <Briefcase className={className} />;
    case 'ShieldAlert': return <ShieldAlert className={className} />;
    case 'Sparkles': return <Sparkles className={className} />;
    case 'Sun': return <Sun className={className} />;
    default: return <Settings className={className} />;
  }
}

export default function App() {
  // Active business website selector
  const [activeBusinessId, setActiveBusinessId] = useState<'ams' | 'rakowski'>('ams');
  
  // Highlight active section context: 'home' | 'services' | 'reviews' | 'contact'
  const [activeTab, setActiveTab] = useState<'home' | 'services' | 'reviews' | 'contact'>('home');

  // Back to Top button state
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Multi-module pre-fill symptom state passing from symptom checker to invoice form
  const [preFilledSymptom, setPreFilledSymptom] = useState('');
  const [preFilledService, setPreFilledService] = useState('');

  const currentBusiness: BusinessDetails = businessesData[activeBusinessId];

  // Monitor scroll height for Back to Top visibility and adjusting highlighting matching section
  useEffect(() => {
    const handleScroll = () => {
      // 1. Back to Top Button visibility height
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }

      // 2. Highlight matching nav selector as we scroll
      const sections = [
        { id: 'o-nas', tab: 'home' },
        { id: 'uslugi', tab: 'services' },
        { id: 'opinie', tab: 'reviews' },
        { id: 'lokalizacja', tab: 'contact' }
      ];

      const scrollPosition = window.scrollY + 200; // Offset checking context top margins

      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveTab(section.tab as any);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // Perform smooth scroll to target section adding viewport offset
  const scrollToSection = (sectionId: string, tabName: 'home' | 'services' | 'reviews' | 'contact') => {
    setActiveTab(tabName);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Helper callbacks to prefill the quote booking form
  const handleAddSymptomToQuote = (symptom: string, service: string) => {
    setPreFilledSymptom(symptom);
    setPreFilledService(service);
    // Scroll smoothly to appointment builder form
    const formElement = document.getElementById('quote-form-section');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const clearPreFilled = () => {
    setPreFilledSymptom('');
    setPreFilledService('');
  };

  // Broken image loader fallback mechanism
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='400' viewBox='0 0 1200 400'><rect width='100%' height='100%' fill='%231c2541'/><text x='50%' y='50%' font-family='sans-serif' font-weight='600' font-size='32' fill='%233a86ff' text-anchor='middle'>A jak Auto / AutoJack Portfolio</text><text x='50%' y='60%' font-family='sans-serif font-size='16' fill='%2364748b' text-anchor='middle'>Grafika poglądowa - Brak połączenia</text></svg>";
  };

  return (
    <div className={`min-h-screen text-slate-100 ${currentBusiness.theme.darkBg} transition-colors duration-500 font-sans antialiased selection:bg-white/10 selection:text-white pb-10`}>
      
      {/* 1. Global Dual Brand Hub Toggle Deck */}
      <div className="bg-black/80 backdrop-blur-md sticky top-0 z-50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-2.5 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono">
          
          {/* Branded Hub label */}
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping shrink-0" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#f8f9fa]/80">
              KRAKÓW BRONOWICE • PORTFOLIO MOTORYZACYJNE
            </span>
          </div>

          {/* Toggle buttons */}
          <div className="flex items-center gap-1.5 bg-neutral-900 border border-white/10 p-1 rounded-xl">
            {/* A jak Auto Button */}
            <button
              id="switcher-ams-btn"
              onClick={() => {
                setActiveBusinessId('ams');
                clearPreFilled();
                window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
              }}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeBusinessId === 'ams'
                  ? 'bg-[#3a86ff] text-white shadow-lg'
                  : 'text-neutral-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Wrench className="w-3.5 h-3.5" />
              A jak Auto (Serwis)
            </button>

            {/* AutoJack Button */}
            <button
              id="switcher-rakowski-btn"
              onClick={() => {
                setActiveBusinessId('rakowski');
                clearPreFilled();
                window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
              }}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeBusinessId === 'rakowski'
                  ? 'bg-[#f77f00] text-white shadow-lg'
                  : 'text-neutral-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Paintbrush className="w-3.5 h-3.5" />
              AutoJack (Blacharstwo)
            </button>
          </div>

          {/* Social direct links stamp */}
          <div className="hidden lg:flex items-center gap-4 text-xs text-neutral-400">
            <span className="flex items-center gap-1 text-green-400 font-bold">
              <CheckCircle2 className="w-3.5 h-3.5" /> Bezpłatna wycena
            </span>
            <span className="text-neutral-600">|</span>
            <span className="flex items-center gap-1">
              Polski mistrz rzemiosła
            </span>
          </div>
        </div>
      </div>

      {/* 2. Brand Sub-Header & Navigation */}
      <header className="border-b border-white/5 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Company Title */}
          <div className="text-center md:text-left space-y-1">
            <h1 className="text-2xl md:text-3xl font-sans font-bold text-white tracking-tight flex items-center justify-center md:justify-start gap-2.5">
              <span>{currentBusiness.name}</span>
              <span 
                className="text-xs font-mono uppercase px-2 py-0.5 rounded border"
                style={{
                  color: currentBusiness.theme.accentColor,
                  borderColor: currentBusiness.theme.accentColor + '50',
                  backgroundColor: currentBusiness.theme.accentColor + '15'
                }}
              >
                {activeBusinessId === 'ams' ? 'Auto Serwis' : 'Lakiernik • Blacharz'}
              </span>
            </h1>
            <p className="text-neutral-400 text-xs md:text-sm max-w-xl leading-relaxed">
              {currentBusiness.tagline}
            </p>
          </div>

          {/* Tabs Menu Navigation */}
          <nav className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10">
            <button
              onClick={() => scrollToSection('o-nas', 'home')}
              className={`px-3 md:px-4 py-2 rounded-lg text-xs font-semibold font-mono transition-all cursor-pointer ${
                activeTab === 'home' 
                  ? 'bg-white/10 text-white border border-white/10' 
                  : 'text-neutral-400 hover:text-white hover:bg-white/5'
              }`}
            >
              O nas
            </button>
            <button
              onClick={() => scrollToSection('uslugi', 'services')}
              className={`px-3 md:px-4 py-2 rounded-lg text-xs font-semibold font-mono transition-all cursor-pointer ${
                activeTab === 'services' 
                  ? 'bg-white/10 text-white border border-white/10' 
                  : 'text-neutral-400 hover:text-white hover:bg-white/5'
              }`}
            >
              Usługi i Ceny
            </button>
            <button
              onClick={() => scrollToSection('opinie', 'reviews')}
              className={`px-3 md:px-4 py-2 rounded-lg text-xs font-semibold font-mono transition-all cursor-pointer ${
                activeTab === 'reviews' 
                  ? 'bg-white/10 text-white border border-white/10' 
                  : 'text-neutral-400 hover:text-white hover:bg-white/5'
              }`}
            >
              Opinie ({currentBusiness.stats.googleReviewsCount})
            </button>
            <button
              onClick={() => scrollToSection('lokalizacja', 'contact')}
              className={`px-3 md:px-4 py-2 rounded-lg text-xs font-semibold font-mono transition-all cursor-pointer ${
                activeTab === 'contact' 
                  ? 'bg-white/10 text-white border border-white/10' 
                  : 'text-neutral-400 hover:text-white hover:bg-white/5'
              }`}
            >
              Lokalizacja
            </button>
          </nav>
        </div>
      </header>

      {/* 3. Hero Visual Section Banner */}
      <div className="relative aspect-[16/6] md:aspect-[21/6] lg:aspect-[32/8] w-full bg-slate-900 overflow-hidden border-b border-white/5">
        <img 
          src={currentBusiness.theme.heroImage} 
          alt={`Warsztat ${currentBusiness.name}`} 
          className="absolute inset-0 w-full h-full object-cover opacity-35"
          onError={handleImageError}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-black/20" />
        
        {/* Hero Inside Stats overlay */}
        <div className="absolute bottom-0 left-0 w-full py-5 md:py-8 px-4 z-10">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
            
            {/* Business Status Badges */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="flex items-center gap-1.5 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-mono font-bold text-green-400 border border-green-500/20">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Czynne: Pn - Pt
              </span>
              <span className="flex items-center gap-1 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-mono font-bold text-white border border-white/10">
                <Clock className="w-3.5 h-3.5" style={{ color: currentBusiness.theme.accentColor }} />
                {currentBusiness.hours.weekdays}
              </span>
            </div>

            {/* Social Proof Badges with Stars */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Google Reviews rating summary badge */}
              <div className="flex items-center gap-2 bg-black/70 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/10 text-xs">
                <span className="font-bold text-white font-mono">Google</span>
                <div className="flex items-center text-yellow-500">
                  <Star className="w-4 h-4 fill-yellow-500" />
                  <span className="text-white font-bold ml-1">{currentBusiness.stats.googleRating}</span>
                </div>
                <span className="text-neutral-400">({currentBusiness.stats.googleReviewsCount} opinii)</span>
              </div>

              {/* Facebook stats summary badge */}
              <div className="flex items-center gap-2 bg-black/70 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/10 text-xs">
                <span className="font-bold text-white font-mono">Facebook</span>
                <div className="flex items-center text-blue-400">
                  <ThumbsUp className="w-3.5 h-3.5 fill-blue-500" />
                  <span className="text-white font-bold ml-1">{currentBusiness.stats.facebookRating}/5</span>
                </div>
                <span className="text-neutral-400">({currentBusiness.stats.facebookLikes} polubień)</span>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* 4. Main Body Content: All sections mounted consecutively */}
      <main className="max-w-7xl mx-auto px-4 py-12 space-y-24">
        
        {/* SECTION 1: ABOUT US & INTERACTIVE UTILITY ASYSTENT */}
        <section id="o-nas" className="scroll-mt-24 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* About Narrative text */}
            <div className="lg:col-span-8 space-y-6">
              <div className="space-y-3">
                <h2 className="text-xl md:text-2xl font-sans font-bold text-white tracking-tight">
                  Witamy w {currentBusiness.name}
                </h2>
                <div className="w-16 h-1 rounded-full" style={{ backgroundColor: currentBusiness.theme.accentColor }} />
              </div>
              <p className="text-neutral-200 text-sm leading-relaxed whitespace-pre-line">
                {currentBusiness.aboutText}
              </p>

              {/* Trust list */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                <div className="flex items-start gap-3 bg-white/5 border border-white/5 p-4 rounded-xl">
                  <Award className="w-6 h-6 text-yellow-500 shrink-0" />
                  <div>
                    <h4 className="font-semibold text-white/95 text-xs uppercase tracking-wider font-mono">Doświadczenie rzemiosła</h4>
                    <p className="text-neutral-400 text-xs mt-1">Ugruntowana pozycja na rynku, setki zadowolonych, powracających kierowców z Krakowa.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-white/5 border border-white/5 p-4 rounded-xl">
                  <CheckCircle2 className="w-6 h-6 text-green-500 shrink-0" />
                  <div>
                    <h4 className="font-semibold text-white/95 text-xs uppercase tracking-wider font-mono">Sprawdzone podzespoły</h4>
                    <p className="text-neutral-400 text-xs mt-1">Stosujemy wyłącznie certyfikowane i oryginalne komponenty i lakiery najwyższej próby.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Info Sidebar Panel */}
            <div className="lg:col-span-4 bg-white/5 border border-white/10 rounded-2xl p-6 space-y-6 shadow-lg shadow-black/15">
              <h3 className="font-sans font-bold text-white text-base">Kontakt z warsztatem</h3>
              
              <div className="space-y-4 text-xs font-mono">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-neutral-400" />
                  <div>
                    <span className="text-neutral-400 block text-[10px]">Infolinia / Telefon:</span>
                    <a href={`tel:${currentBusiness.phone}`} className="text-white hover:underline font-bold text-sm block">
                      {currentBusiness.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-neutral-400" />
                  <div>
                    <span className="text-neutral-400 block text-[10px]">Email:</span>
                    <a href={`mailto:${currentBusiness.email}`} className="text-white hover:underline text-sm block">
                      {currentBusiness.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-neutral-400" />
                  <div>
                    <span className="text-neutral-400 block text-[10px]">Lokalizacja:</span>
                    <span className="text-white text-sm block font-sans">
                      {currentBusiness.address.city}, Polska
                    </span>
                  </div>
                </div>
              </div>

              {/* Direct Phone button */}
              <a
                href={`tel:${currentBusiness.phone}`}
                id="phone-call-floating-btn"
                className="w-full py-3 rounded-xl transition-all font-bold text-xs text-center text-white block select-none shadow hover:brightness-110 active:scale-[0.98]"
                style={{ backgroundColor: currentBusiness.theme.accentColor }}
              >
                Zadzwoń teraz
              </a>
            </div>

          </div>

          {/* Business-specific Interactive Tool showcase elements */}
          <div className="border-t border-white/10 pt-16">
            <h3 className="text-lg md:text-xl font-sans font-bold text-white mb-6 text-center">
              Wypróbuj nasze interaktywne moduły online
            </h3>
            
            {activeBusinessId === 'ams' ? (
              /* AMS: Symptom Diagnostician Tool */
              <div className="space-y-6">
                <div className="max-w-3xl mx-auto text-center space-y-4">
                  <span className="text-[#3a86ff] font-mono font-bold text-xs uppercase tracking-widest block">Udogodnienie online</span>
                  <h4 className="text-2xl font-sans font-bold text-white">Samodzielna weryfikacja usterek kołowych</h4>
                  <p className="text-neutral-300 text-sm leading-relaxed">
                    Uruchomiliśmy bezpłatny kreator symptomów. Wybierz co doskwiera Twojemu pojazdowi, a algorytm automatycznie dobierze zakres prac mechanicznych i orientacyjny cennik. Możesz od razu przesłać dane do formularza wyceny na dole strony w celu rezerwacji terminu.
                  </p>
                </div>
                <SymptomChecker 
                  onAddSymptomToQuote={handleAddSymptomToQuote} 
                  accentColor={currentBusiness.theme.accentColor}
                />
              </div>
            ) : (
              /* Jacek Rakowski: Before/After painting comparison slider */
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 flex flex-col justify-center space-y-4">
                  <span className="text-[#f77f00] font-mono font-bold text-xs uppercase tracking-widest block">Precyzja rzemiosła</span>
                  <h4 className="text-2xl font-sans font-bold text-white">Niewidoczne łączenia i idealny lakier</h4>
                  <p className="text-neutral-300 text-sm leading-relaxed">
                    Dzięki własnej bezpyłowej kabinie lakierniczej oraz komputerowemu dobieraniu pigmentów, każdy naprawiony próg, błotnik czy zderzak odzyskuje fabryczny lakier bez efektu plam i odcięć tonacyjnych.
                  </p>
                  <p className="text-neutral-400 text-xs leading-relaxed">
                    Skorzystaj z wbudowanego interaktywnego suwaka po prawej stronie, aby sprawdzić precyzję lakierów polimerowych przed i po procesie naprawczym.
                  </p>
                </div>
                <div className="lg:col-span-7">
                  <BeforeAfterSlider />
                </div>
              </div>
            )}
          </div>

          {/* Inquiry and Contact booking segment */}
          <div id="quote-form-section" className="border-t border-white/10 pt-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <span className="font-mono font-bold text-xs uppercase tracking-widest block" style={{ color: currentBusiness.theme.accentColor }}>
                    Szybka Rezerwacja Wizyty
                  </span>
                  <h4 className="text-2xl font-sans font-bold text-white">Darmowa wycena i kalkulacja terminu</h4>
                  <p className="text-neutral-300 text-xs leading-relaxed">
                    Chcesz zapisać się na wymianę klocków, usunięcie rdzy, geometrię kół czy bezpłatną wycenę lakierniczą? Wypełnij formularz obok. Oddzwonimy w ekspresowym tempie!
                  </p>
                  
                  {preFilledService && (
                    <div className="bg-white/5 border border-amber-500/30 rounded-xl p-4 text-xs space-y-2 text-amber-300">
                      <p className="font-bold flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 animate-pulse" /> Automatycznie zaczytano objaw usterki!
                      </p>
                      <p className="text-neutral-300 leading-relaxed">
                        Przesunięto dane z Asystenta Diagnostyki do opisu formularza po prawej stronie. Wszystko jest gotowe do wysłania.
                      </p>
                    </div>
                  )}
                </div>

                <div className="space-y-2 border-t border-white/5 pt-4">
                  <h5 className="font-bold text-white text-xs font-mono uppercase tracking-wider">Honorowane płatności:</h5>
                  <ul className="text-[11px] text-neutral-400 space-y-1">
                    <li>• Gotówka / Karta Płatnicza / BLIK</li>
                    <li>• Faktura VAT 23% dla firm i flot</li>
                    <li>• Bezgotówkowe likwidowanie szkód (Direct Billing)</li>
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-7">
                <QuoteForm 
                  businessId={activeBusinessId}
                  services={currentBusiness.services}
                  preFilledSymptom={preFilledSymptom}
                  preFilledService={preFilledService}
                  accentColor={currentBusiness.theme.accentColor}
                  onClearPreFilled={clearPreFilled}
                />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: SERVICES & CENNIK */}
        <section id="uslugi" className="scroll-mt-24 space-y-8 border-t border-white/10 pt-16">
          <div className="space-y-3">
            <h2 className="text-xl md:text-2xl font-sans font-bold text-white tracking-tight animate-fade-in">
              Nasze usługi i orientacyjne ceny
            </h2>
            <p className="text-neutral-400 text-xs md:text-sm">
              Przejrzyste i stałe koszty robocizny. Ceny oryginalnych części oraz zamienników zależą od marki, modelu i specyfikacji silnika Twojego pojazdu.
            </p>
            <div className="w-16 h-1 rounded-full" style={{ backgroundColor: currentBusiness.theme.accentColor }} />
          </div>

          {/* Service list grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentBusiness.services.map((service) => (
              <div 
                key={service.id} 
                className="bg-white/5 border border-white/10 hover:border-white/20 rounded-2xl p-6 flex flex-col justify-between transition-all hover:-translate-y-1 shadow-md shadow-black/10 group"
              >
                <div>
                  {/* Icon & Title */}
                  <div className="flex items-center gap-3 mb-4">
                    <span 
                      className="p-2.5 rounded-xl bg-white/5 transition-all group-hover:bg-white/10"
                      style={{ color: currentBusiness.theme.accentColor }}
                    >
                      {renderServiceIcon(service.iconName)}
                    </span>
                    <h3 className="font-sans font-semibold text-white text-sm md:text-base leading-snug">
                      {service.title}
                    </h3>
                  </div>

                  <p className="text-neutral-300 text-xs leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                {/* Price stamp & Button */}
                <div className="border-t border-white/5 pt-4 flex items-center justify-between text-xs font-mono">
                  <span className="text-neutral-400">Koszt robocizny:</span>
                  <strong className="text-white text-sm">{service.priceEstimate}</strong>
                </div>
              </div>
            ))}
          </div>

          {/* Specialized helper block */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 md:p-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="space-y-1 max-w-2xl text-center md:text-left">
              <h4 className="font-sans font-bold text-white text-sm">Nie znalazłeś swojej usterki na powyższej liście?</h4>
              <p className="text-neutral-400 text-xs leading-relaxed">
                Prowadzimy kompleksowe, indywidualne naprawy nietypowe, wymiany rozruszników, geometrie 3D, pełną pomoc blacharską oraz lakierowanie częściowe (spot repair) elementów. Zgłoś się do nas telefonicznie w celu przygotowania wyceny.
              </p>
            </div>
            <a 
              href={`tel:${currentBusiness.phone}`}
              id="direct-call-quote-btn"
              className="px-5 py-2.5 rounded-xl font-bold font-sans text-xs text-white shrink-0 block text-center shadow active:scale-95"
              style={{ backgroundColor: currentBusiness.theme.accentColor }}
            >
              Wyślij / Zapytaj o wycenę
            </a>
          </div>
        </section>

        {/* SECTION 3: REVIEWS (OPINIE) */}
        <section id="opinie" className="scroll-mt-24 space-y-8 border-t border-white/10 pt-16">
          <div className="space-y-3">
            <h2 className="text-xl md:text-2xl font-sans font-bold text-white tracking-tight">
              Opinie Google dla {currentBusiness.name}
            </h2>
            <p className="text-neutral-400 text-xs md:text-sm">
              Zaufanie buduje się latami. Prezentujemy autentyczne opinie, zebrane bezpośrednio od kierowców na terenie Krakowa. Średnia ocen na platformie wynosi pomyślne <strong>{currentBusiness.stats.googleRating}/5★</strong>.
            </p>
            <div className="w-16 h-1 rounded-full" style={{ backgroundColor: currentBusiness.theme.accentColor }} />
          </div>

          {/* Rotating Google reviews summary carousel */}
          <ReviewCarousel 
            reviews={currentBusiness.reviews} 
            accentColor={currentBusiness.theme.accentColor} 
          />

          {/* Full static reviews backup directory list */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-white/10">
            {currentBusiness.reviews.map((rev) => (
              <div key={rev.id} className="bg-white/5 border border-white/5 p-5 rounded-2xl hover:border-white/10 transition-colors flex flex-col justify-between shadow">
                <div>
                  <div className="flex items-center justify-between mb-3 text-xs font-mono text-neutral-400">
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-yellow-400 text-yellow-500' : 'text-neutral-600'}`}
                        />
                      ))}
                    </div>
                    <span className="text-[10px] text-neutral-500">Google Maps Verified Check</span>
                  </div>
                  <p className="text-neutral-300 text-xs italic leading-relaxed mb-4">
                    &ldquo;{rev.text}&rdquo;
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-white/5 pt-3 mt-2">
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white font-mono"
                      style={{ backgroundColor: currentBusiness.theme.accentColor }}
                    >
                      {rev.avatar}
                    </div>
                    <span className="text-white text-xs font-medium">{rev.author}</span>
                  </div>
                  <span className="text-[10px] text-neutral-500 font-mono">{rev.relativeTime}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 4: LOCATION & DETAILS */}
        <section id="lokalizacja" className="scroll-mt-24 space-y-8 border-t border-white/10 pt-16">
          <div className="space-y-3">
            <h2 className="text-xl md:text-2xl font-sans font-bold text-white tracking-tight">
              Lokalizacja i nawigacja dojazdu
            </h2>
            <p className="text-neutral-400 text-xs md:text-sm">
              Nasz warsztat rzemieślniczy znajduje się w dogodnej komunikacyjnie strefie w Krakowie. Skorzystaj z interaktywnej nawigacji i zaplanuj trasę.
            </p>
            <div className="w-16 h-1 rounded-full" style={{ backgroundColor: currentBusiness.theme.accentColor }} />
          </div>

          {/* Main Interactive Map component */}
          <InteractiveMap 
            name={currentBusiness.name}
            street={currentBusiness.address.street}
            city={currentBusiness.address.city}
            zip={currentBusiness.address.zip}
            lat={currentBusiness.coordinates.lat}
            lng={currentBusiness.coordinates.lng}
            phone={currentBusiness.phone}
            googleMapsLink={currentBusiness.address.googleMapsLink}
            accentColor={currentBusiness.theme.accentColor}
          />

          {/* Travel details grid info stamps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 text-xs">
            <div className="bg-white/5 border border-white/5 p-5 rounded-2xl text-center space-y-2 shadow">
              <span className="p-2 bg-white/5 rounded-full inline-block text-white">
                <MapPin className="w-4 h-4" />
              </span>
              <h4 className="font-semibold text-white">Lokalizacja koordynatów GPS</h4>
              <p className="text-neutral-300 font-mono">
                {currentBusiness.coordinates.lat.toFixed(4)}° N, {currentBusiness.coordinates.lng.toFixed(4)}° E
              </p>
              <p className="text-neutral-500">Kraków, Małopolskie, PL</p>
            </div>

            <div className="bg-white/5 border border-white/5 p-5 rounded-2xl text-center space-y-2 shadow">
              <span className="p-2 bg-white/5 rounded-full inline-block text-white">
                <Clock className="w-4 h-4" />
              </span>
              <h4 className="font-semibold text-white">Godziny otwarcia</h4>
              <p className="text-neutral-300">
                Poniedziałek - Piątek: {currentBusiness.hours.weekdays}
              </p>
              <p className="text-neutral-400 font-mono text-[10px] bg-white/5 py-1 rounded inline-block px-2">
                Sobota: {currentBusiness.hours.saturday}
              </p>
            </div>

            <div className="bg-white/5 border border-white/5 p-5 rounded-2xl text-center space-y-2 shadow">
              <span className="p-2 bg-white/5 rounded-full inline-block text-white">
                <Phone className="w-4 h-4" />
              </span>
              <h4 className="font-semibold text-white">Błyskawiczne zgłaszanie pytań</h4>
              <p className="text-neutral-300 font-bold text-sm">
                tel. {currentBusiness.phone}
              </p>
              <p className="text-neutral-500 font-sans">Możliwy kontakt telefoniczny w godzinach pracy</p>
            </div>
          </div>
        </section>

      </main>

      {/* 5. Footer and copyright disclaimer */}
      <footer className="border-t border-white/10 bg-black/40 py-12 text-xs text-neutral-400 mt-20">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-12 gap-8">
          
          <div className="md:col-span-5 space-y-3">
            <h4 className="font-sans font-bold text-white text-sm">Krakowskie Portfolio Motoryzacyjne</h4>
            <p className="text-neutral-400 text-xs leading-relaxed max-w-sm">
              Wspólny portal demonstracyjny i bazy informacji dla cenionych warsztatów samochodowych. Przełączaj się u góry strony, aby przeglądać poszczególne witryny wizytówkowe w portfolio.
            </p>
          </div>

          <div className="md:col-span-4 space-y-3 font-mono text-[11px]">
            <h4 className="font-sans font-bold text-white text-xs uppercase tracking-wider">Warsztaty w portfolio</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => { setActiveBusinessId('ams'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="hover:underline text-neutral-300 hover:text-white cursor-pointer text-left"
                >
                  ✓ A jak Auto – warsztat samochodowy, Kraków
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setActiveBusinessId('rakowski'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="hover:underline text-neutral-300 hover:text-white cursor-pointer text-left"
                >
                  ✓ AutoJack – blacharstwo i lakiernictwo, Kraków
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3 font-mono text-[11px] text-right">
            <h4 className="font-sans font-bold text-white text-xs uppercase tracking-wider text-right">Wyszukiwarka</h4>
            <p className="text-neutral-400 leading-relaxed text-right">
              Integracja wsparta mapami, dynamicznymi kalkulatorami oraz wbudowaną bazą opinii.
            </p>
            <p className="text-neutral-500 text-[10px] text-right">
              © {new Date().getFullYear()} Kraków Auto Portfolio. Wszelkie prawa zastrzeżone.
            </p>
          </div>

        </div>
      </footer>

      {/* 6. Smooth Back to Top dynamic utility button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 15 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-40 p-3 rounded-full shadow-2xl transition-all cursor-pointer text-white border border-white/20 select-none flex items-center justify-center hover:-translate-y-1 active:scale-95"
            style={{ backgroundColor: currentBusiness.theme.accentColor }}
            aria-label="Wróć na górę"
          >
            <ChevronUp className="w-5 h-5 stroke-[2.5]" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
