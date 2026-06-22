import { useState } from 'react';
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
  Share2,
  ListFilter,
  Users,
  Award,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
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
  // Navigation: state determining which business website is being active
  const [activeBusinessId, setActiveBusinessId] = useState<'ams' | 'rakowski'>('ams');
  // Sub-tabs: 'home' | 'services' | 'reviews' | 'contact'
  const [activeTab, setActiveTab] = useState<'home' | 'services' | 'reviews' | 'contact'>('home');

  // Multi-module pre-fill symptom state passing from symptom checker to invoice form
  const [preFilledSymptom, setPreFilledSymptom] = useState('');
  const [preFilledService, setPreFilledService] = useState('');

  const currentBusiness: BusinessDetails = businessesData[activeBusinessId];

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

  return (
    <div className={`min-h-screen text-slate-100 ${currentBusiness.theme.darkBg} transition-colors duration-500 font-sans antialiased selection:bg-white/10 selection:text-white`}>
      
      {/* 1. Global Dual Brand Hub Toggle Deck */}
      <div className="bg-black/80 backdrop-blur-md sticky top-0 z-50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-2.5 flex flex-col sm:flex-row items-center justify-between gap-3">
          
          {/* Branded Hub label */}
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping shrink-0" />
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#f8f9fa]/80">
              KRAKÓW BRONOWICE • PORTAL MOTORYZACYJNY
            </span>
          </div>

          {/* Toggle buttons */}
          <div className="flex items-center gap-1.5 bg-neutral-900 border border-white/10 p-1 rounded-xl">
            {/* AMS Button */}
            <button
              id="switcher-ams-btn"
              onClick={() => {
                setActiveBusinessId('ams');
                setActiveTab('home');
                clearPreFilled();
              }}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeBusinessId === 'ams'
                  ? 'bg-[#3a86ff] text-white shadow-lg'
                  : 'text-neutral-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Wrench className="w-3.5 h-3.5" />
              AMS Bronowicki (Serwis)
            </button>

            {/* Jacek Rakowski Button */}
            <button
              id="switcher-rakowski-btn"
              onClick={() => {
                setActiveBusinessId('rakowski');
                setActiveTab('home');
                clearPreFilled();
              }}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeBusinessId === 'rakowski'
                  ? 'bg-[#f77f00] text-white shadow-lg'
                  : 'text-neutral-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Paintbrush className="w-3.5 h-3.5" />
              Jacek Rakowski (Blacharstwo)
            </button>
          </div>

          {/* Social direct links stamp */}
          <div className="hidden lg:flex items-center gap-4 text-xs font-mono text-neutral-400">
            <span className="flex items-center gap-1 text-green-400">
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
              onClick={() => setActiveTab('home')}
              className={`px-3 md:px-4 py-2 rounded-lg text-xs font-semibold font-mono transition-all cursor-pointer ${
                activeTab === 'home' 
                  ? 'bg-white/10 text-white border border-white/10' 
                  : 'text-neutral-400 hover:text-white hover:bg-white/5'
              }`}
            >
              O nas
            </button>
            <button
              onClick={() => setActiveTab('services')}
              className={`px-3 md:px-4 py-2 rounded-lg text-xs font-semibold font-mono transition-all cursor-pointer ${
                activeTab === 'services' 
                  ? 'bg-white/10 text-white border border-white/10' 
                  : 'text-neutral-400 hover:text-white hover:bg-white/5'
              }`}
            >
              Usługi i Ceny
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`px-3 md:px-4 py-2 rounded-lg text-xs font-semibold font-mono transition-all cursor-pointer ${
                activeTab === 'reviews' 
                  ? 'bg-white/10 text-white border border-white/10' 
                  : 'text-neutral-400 hover:text-white hover:bg-white/5'
              }`}
            >
              Opinie ({currentBusiness.stats.googleReviewsCount})
            </button>
            <button
              onClick={() => setActiveTab('contact')}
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

      {/* 4. Main Body Content Switcher based on currentTab */}
      <main className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        <AnimatePresence mode="wait">
          
          {/* TAB 1: HOME */}
          {activeTab === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-12"
            >
              {/* Grid: Description & Stats Cards */}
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
                        <h4 className="font-semibold text-white/95 text-xs uppercase tracking-wider font-mono">Ponad 15 lat rzemiosła</h4>
                        <p className="text-neutral-400 text-xs mt-1">Ugruntowana pozycja na krakowskim rynku, setki zadowolonych, powracających klientów.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 bg-white/5 border border-white/5 p-4 rounded-xl">
                      <CheckCircle2 className="w-6 h-6 text-green-500 shrink-0" />
                      <div>
                        <h4 className="font-semibold text-white/95 text-xs uppercase tracking-wider font-mono">Gwarancja jakości i części</h4>
                        <p className="text-neutral-400 text-xs mt-1">Stosujemy wyłącznie sprawdzone i certyfikowane podzespoły od autoryzowanych hurtowników.</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Info Sidebar Panel */}
                <div className="lg:col-span-4 bg-white/5 border border-white/10 rounded-2xl p-6 space-y-6">
                  <h3 className="font-sans font-bold text-white text-base">Szybki kontakt</h3>
                  
                  <div className="space-y-4 text-xs font-mono">
                    <div className="flex items-center gap-3">
                      <Phone className="w-4 h-4 text-neutral-400" />
                      <div>
                        <span className="text-neutral-400 block text-[10px]">Zadzwoń do nas:</span>
                        <a href={`tel:${currentBusiness.phone}`} className="text-white hover:underline font-bold text-sm block">
                          {currentBusiness.phone}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Mail className="w-4 h-4 text-neutral-400" />
                      <div>
                        <span className="text-neutral-400 block text-[10px]">Napisz e-mail:</span>
                        <a href={`mailto:${currentBusiness.email}`} className="text-white hover:underline text-sm block">
                          {currentBusiness.email}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <MapPin className="w-4 h-4 text-neutral-400" />
                      <div>
                        <span className="text-neutral-400 block text-[10px]">Miejsce warsztatu:</span>
                        <span className="text-white text-sm block font-sans">
                          {currentBusiness.address.street}, {currentBusiness.address.zip} Kraków
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Direct Phone button */}
                  <a
                    href={`tel:${currentBusiness.phone}`}
                    id="phone-call-floating-btn"
                    className="w-full py-3 rounded-xl transition-all font-bold text-xs text-center text-white block select-none"
                    style={{ backgroundColor: currentBusiness.theme.accentColor }}
                  >
                    Zadzwoń teraz
                  </a>
                </div>

              </div>

              {/* Business-specific Interactive Tool showcase elements */}
              <div className="border-t border-white/10 pt-12">
                <h3 className="text-lg md:text-xl font-sans font-bold text-white mb-6 text-center">
                  Wypróbuj nasze interaktywne moduły online
                </h3>
                
                {activeBusinessId === 'ams' ? (
                  /* AMS: Symptom Diagnostician Tool */
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                    <div className="lg:col-span-7 flex flex-col justify-between">
                      <div className="space-y-4">
                        <span className="text-[#3a86ff] font-mono font-bold text-xs uppercase tracking-widest block">Udogodnienie online</span>
                        <h4 className="text-2xl font-sans font-bold text-white">Samodzielna weryfikacja usterek kołowych</h4>
                        <p className="text-neutral-300 text-sm leading-relaxed">
                          Nasi inżynierowie przygotowali bezpłatny kreator symptomów. Wybierz co doskwiera Twojemu pojazdowi, a algorytm przypisze zakres prac mechanicznych i orientacyjny cennik. Możesz od razu przesłać te dane do naszego systemu w celu błyskawicznej rezerwacji podnośnika serwisowego.
                        </p>
                      </div>
                      <div className="mt-6 border-l-2 border-white/10 pl-4 py-1 text-xs text-neutral-400">
                        * Uwaga: Wynik diagnostyki on-line ma charakter informacyjny i nie zastępuje profesjonalnego sprawdzenia pojazdu na szarpakach w warsztacie stacjonarnym.
                      </div>
                    </div>
                    <div className="lg:col-span-12">
                      <SymptomChecker 
                        onAddSymptomToQuote={handleAddSymptomToQuote} 
                        accentColor={currentBusiness.theme.accentColor}
                      />
                    </div>
                  </div>
                ) : (
                  /* Jacek Rakowski: Before/After painting comparison slider */
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                    <div className="lg:col-span-5 flex flex-col justify-center">
                      <div className="space-y-4">
                        <span className="text-[#f77f00] font-mono font-bold text-xs uppercase tracking-widest block font-medium">Precyzja rzemiosła</span>
                        <h4 className="text-2xl font-sans font-bold text-white">Niewidoczne łączenia i idealny lakier</h4>
                        <p className="text-neutral-300 text-sm leading-relaxed">
                          Dzięki własnej bezpyłowej kabinie lakierniczej oraz komputerowemu dobieraniu pigmentów, każdy naprawiony u nas próg, błotnik czy maska odzyskuje fabryczny lakier bez efektu &rdquo;chmurek&rdquo; i odcięć tonacyjnych.
                        </p>
                        <p className="text-neutral-400 text-xs">
                          Skorzystaj z wbudowanego suwaka po prawej stronie, aby ocenić precyzję lakierów polimerowych przed i po procesie cieniowania naprawczego.
                        </p>
                      </div>
                    </div>
                    <div className="lg:col-span-7">
                      <BeforeAfterSlider />
                    </div>
                  </div>
                )}
              </div>

              {/* Mini Reviews Carousel Panel in Home */}
              <div className="border-t border-white/10 pt-12 space-y-6">
                <div className="text-center space-y-2">
                  <h3 className="text-xl md:text-2xl font-sans font-bold text-white">
                    Opinie Klientów z Google Maps
                  </h3>
                  <p className="text-neutral-400 text-xs max-w-xl mx-auto leading-relaxed">
                    Szczycimy się stałą rotacją 10-u rzetelnych, autentycznych opinii zebranych od kierowców na terenie Krakowa.
                  </p>
                </div>
                <ReviewCarousel 
                  reviews={currentBusiness.reviews} 
                  accentColor={currentBusiness.theme.accentColor} 
                />
              </div>

              {/* Inquiry and Contact booking segment */}
              <div id="quote-form-section" className="border-t border-white/10 pt-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                  <div className="lg:col-span-5 flex flex-col justify-between">
                    <div className="space-y-4">
                      <span className="font-mono font-bold text-xs uppercase tracking-widest block" style={{ color: currentBusiness.theme.accentColor }}>
                        Szybka Rezerwacja
                      </span>
                      <h4 className="text-2xl font-sans font-bold text-white">Formularz szybkiego kontaktu i wyceny</h4>
                      <p className="text-neutral-300 text-xs leading-relaxed">
                        Chcesz zapisać się na wymianę klocków, diagnostykę silnika, usuwanie rdzy czy wycenę powypadkową? Wypełnij krótki formularz. 
                      </p>
                      
                      {preFilledService && (
                        <div className="bg-white/5 border border-amber-500/30 rounded-xl p-4 text-xs space-y-2 text-amber-300">
                          <p className="font-bold flex items-center gap-1">
                            <Sparkles className="w-3.5 h-3.5" /> Automatycznie zaczytano objaw usterki!
                          </p>
                          <p className="text-neutral-300">
                            Przesunięto dane z Asystenta Diagnostyki do opisu formularza poniżej. Możesz uzupełnić swoje dane kontaktowe, aby wysłać zgłoszenie.
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2 border-t border-white/5 pt-4">
                      <h5 className="font-bold text-white text-xs font-mono uppercase tracking-wider">Metody rozliczenia:</h5>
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

            </motion.div>
          )}

          {/* TAB 2: SERVICES */}
          {activeTab === 'services' && (
            <motion.div
              key="services"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-8"
            >
              <div className="space-y-3">
                <h2 className="text-xl md:text-2xl font-sans font-bold text-white tracking-tight">
                  Nasze usługi i orientacyjne ceny
                </h2>
                <p className="text-neutral-400 text-xs md:text-sm">
                  Przejrzyste, przejrzyste koszty robocizny. Ceny części zależą od marki, modelu i pojemności silnika Twojego samochodu.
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

              {/* Specialized notification */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 md:p-6 flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="space-y-1 max-w-2xl text-center md:text-left">
                  <h4 className="font-sans font-bold text-white text-sm">Nie znalazłeś konkretnej usterki na liście?</h4>
                  <p className="text-neutral-400 text-xs">
                    Prowadzimy również nietypowe naprawy mechaniczne, montaż haków holowniczych, wymiany rozruszników, alternatów, wymianę płynu chłodniczego i hamulcowego. Skontaktuj się z nami telefonicznie w celu przygotowania bezpłatnej wyceny części.
                  </p>
                </div>
                <a 
                  href={`tel:${currentBusiness.phone}`}
                  id="direct-call-quote-btn"
                  className="px-5 py-2.5 rounded-xl font-bold font-sans text-xs text-white shrink-0 block text-center"
                  style={{ backgroundColor: currentBusiness.theme.accentColor }}
                >
                  Szybka wycena telefoniczna
                </a>
              </div>

            </motion.div>
          )}

          {/* TAB 3: REVIEWS */}
          {activeTab === 'reviews' && (
            <motion.div
              key="reviews"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-8"
            >
              <div className="space-y-3">
                <h2 className="text-xl md:text-2xl font-sans font-bold text-white tracking-tight">
                  Opinie Google dla {currentBusiness.name}
                </h2>
                <p className="text-neutral-400 text-xs md:text-sm">
                  Transparentność to nasza marka. Prezentujemy aktualną bazę 10 autentycznych opinii, zadowolonych kierowców. Średnia ocen na portalu to <strong>{currentBusiness.stats.googleRating}/5★</strong>.
                </p>
                <div className="w-16 h-1 rounded-full" style={{ backgroundColor: currentBusiness.theme.accentColor }} />
              </div>

              {/* Main Rotating Carousel Card inside reviews page */}
              <ReviewCarousel 
                reviews={currentBusiness.reviews} 
                accentColor={currentBusiness.theme.accentColor} 
              />

              {/* Grid with ALL 10 reviews side-by-side representing transparent backup database search */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-white/10">
                {currentBusiness.reviews.map((rev) => (
                  <div key={rev.id} className="bg-white/5 border border-white/5 p-5 rounded-2xl hover:border-white/10 transition-colors flex flex-col justify-between">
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
                        <span className="text-[10px]">Google Maps Verified Check</span>
                      </div>
                      <p className="text-neutral-300 text-xs italic leading-relaxed mb-4">
                        &ldquo;{rev.text}&rdquo;
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/5 pt-3 mt-2">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white"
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

            </motion.div>
          )}

          {/* TAB 4: CONTACT / MAPS */}
          {activeTab === 'contact' && (
            <motion.div
              key="contact"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-8"
            >
              <div className="space-y-3">
                <h2 className="text-xl md:text-2xl font-sans font-bold text-white tracking-tight">
                  Lokalizacja na mapie i dojazd
                </h2>
                <p className="text-neutral-400 text-xs md:text-sm">
                  Nasz warsztat znajduje się w dogodnej lokalizacji w Krakowie. Skorzystaj z interaktywnej nawigacji i wyznaczania tras.
                </p>
                <div className="w-16 h-1 rounded-full" style={{ backgroundColor: currentBusiness.theme.accentColor }} />
              </div>

              {/* Main Interactive Map wrapper */}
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

              {/* Additional travel / contact details block */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 text-xs">
                <div className="bg-white/5 border border-white/5 p-5 rounded-2xl text-center space-y-2">
                  <span className="p-2 bg-white/5 rounded-full inline-block text-white">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <h4 className="font-semibold text-white">Adres koordynatów GPS</h4>
                  <p className="text-neutral-300 font-mono">
                    {currentBusiness.coordinates.lat.toFixed(4)}° N, {currentBusiness.coordinates.lng.toFixed(4)}° E
                  </p>
                  <p className="text-neutral-500">Bronowice / Ojców Krowodrza area, Kraków, PL</p>
                </div>

                <div className="bg-white/5 border border-white/5 p-5 rounded-2xl text-center space-y-2">
                  <span className="p-2 bg-white/5 rounded-full inline-block text-white">
                    <Clock className="w-4 h-4" />
                  </span>
                  <h4 className="font-semibold text-white">Godziny przyjmowania pojazdów</h4>
                  <p className="text-neutral-300">
                    Poniedziałek - Piątek: {currentBusiness.hours.weekdays}
                  </p>
                  <p className="text-neutral-400 font-mono text-[10px] bg-white/5 py-1 rounded inline-block px-2">
                    Sobota: {currentBusiness.hours.saturday}
                  </p>
                </div>

                <div className="bg-white/5 border border-white/5 p-5 rounded-2xl text-center space-y-2">
                  <span className="p-2 bg-white/5 rounded-full inline-block text-white">
                    <Phone className="w-4 h-4" />
                  </span>
                  <h4 className="font-semibold text-white">Zgłaszanie szkód i pomoc drogowa</h4>
                  <p className="text-neutral-300 font-bold text-sm">
                    {currentBusiness.phone}
                  </p>
                  <p className="text-neutral-500">Możliwy kontakt telefoniczny po godzinach zamknięcia</p>
                </div>
              </div>

            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* 5. Footer and copyright disclaimer */}
      <footer className="border-t border-white/10 bg-black/40 py-12 text-xs text-neutral-400 mt-20">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-12 gap-8">
          
          <div className="md:col-span-5 space-y-3">
            <h4 className="font-sans font-bold text-white text-sm">Sektor Motoryzacyjny Kraków</h4>
            <p className="text-neutral-400 text-xs leading-relaxed max-w-sm">
              Wsporny portal promocyjny i bazy informacji dla cenionych krakowskich warsztatów samochodowych. Przełączaj się u góry portalu, aby przeglądać dedykowane witryny firmowe.
            </p>
          </div>

          <div className="md:col-span-4 space-y-3 font-mono text-[11px]">
            <h4 className="font-sans font-bold text-white text-xs uppercase tracking-wider">Warsztaty</h4>
            <ul className="space-y-1.5">
              <li>
                <button
                  onClick={() => { setActiveBusinessId('ams'); setActiveTab('home'); }}
                  className="hover:underline text-neutral-300 hover:text-white cursor-pointer"
                >
                  ✓ AMS Bronowicki - warsztat samochodowy, Kraków
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setActiveBusinessId('rakowski'); setActiveTab('home'); }}
                  className="hover:underline text-neutral-300 hover:text-white cursor-pointer"
                >
                  ✓ Jacek Rakowski - Blacharstwo i lakiernictwo, Kraków
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3 font-mono text-[11px] text-right">
            <h4 className="font-sans font-bold text-white text-xs uppercase tracking-wider text-right">Zgodność z danymi</h4>
            <p className="text-neutral-400 leading-relaxed">
              Integracja wsparta mapami Google, danymi Facebook i rotacją 10-u opinii.
            </p>
            <p className="text-neutral-500 text-[10px]">
              © {new Date().getFullYear()} Kraków Auto Hub. Wszelkie prawa zastrzeżone.
            </p>
          </div>

        </div>
      </footer>
    </div>
  );
}
