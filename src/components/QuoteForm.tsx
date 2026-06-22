import React, { useState, useEffect } from 'react';
import { Calendar, Phone, Mail, User, Check, AlertCircle, Sparkles, Send } from 'lucide-react';

interface QuoteFormProps {
  businessId: 'ams' | 'rakowski';
  services: { id: string; title: string }[];
  preFilledSymptom: string;
  preFilledService: string;
  accentColor: string;
  onClearPreFilled: () => void;
}

export default function QuoteForm({
  businessId,
  services,
  preFilledSymptom,
  preFilledService,
  accentColor,
  onClearPreFilled
}: QuoteFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [selectedService, setSelectedService] = useState('');
  const [date, setDate] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState('');
  const [error, setError] = useState('');

  // Update selection if parent pre-fills it
  useEffect(() => {
    if (preFilledService) {
      // Find matching service id (rough check)
      const found = services.find(s => s.title.toLowerCase().includes(preFilledService.toLowerCase()) || preFilledService.toLowerCase().includes(s.title.toLowerCase()));
      if (found) {
        setSelectedService(found.id);
      } else {
        setSelectedService('other');
      }

      // Add symptom notes to message description fields
      setMessage(`Zgłoszenie z Asystenta Diagnostyki:\nObjaw: ${preFilledSymptom}\nZalecana usługa: ${preFilledService}`);
    }
  }, [preFilledSymptom, preFilledService, services]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !phone.trim() || !email.trim()) {
      setError('Uzupełnij wszystkie wymagane pola (Imię, Telefon, Email).');
      return;
    }

    // Generate simulated ticket confirmation ID
    const randomTicket = `${businessId.toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setTicketId(randomTicket);
    setSubmitted(true);
    onClearPreFilled(); // clear parent states
  };

  const resetForm = () => {
    setName('');
    setPhone('');
    setEmail('');
    setSelectedService('');
    setDate('');
    setMessage('');
    setSubmitted(false);
    setTicketId('');
  };

  if (submitted) {
    return (
      <div className="bg-gradient-to-br from-green-950/40 to-black/40 border border-green-500/30 rounded-2xl p-6 md:p-8 text-center space-y-5 shadow-xl">
        <div className="w-14 h-14 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center mx-auto text-green-400">
          <Check className="w-8 h-8 stroke-[2.5]" />
        </div>
        <div className="space-y-2">
          <h4 className="font-sans font-bold text-white text-xl">Dziękujemy za przesłanie zgłoszenia!</h4>
          <p className="text-neutral-300 text-xs">
            Twoje zapytanie o wycenę i rezerwację terminu zostało pomyślnie zarejestrowane w naszym systemie. Skontaktujemy się z Tobą telefonicznie w ciągu najbliższej godziny.
          </p>
        </div>

        {/* Dynamic confirmation invoice */}
        <div className="bg-black/40 border border-white/5 rounded-xl p-4 max-w-sm mx-auto text-left space-y-2 text-xs font-mono text-neutral-300">
          <div className="flex justify-between border-b border-white/10 pb-2 mb-2 text-white">
            <span>KOD REZERWACJI</span>
            <span className="font-bold text-green-400">{ticketId}</span>
          </div>
          <div className="flex justify-between">
            <span>Klient:</span>
            <span className="text-white">{name}</span>
          </div>
          <div className="flex justify-between">
            <span>Telefon do kontaktu:</span>
            <span className="text-white">{phone}</span>
          </div>
          <div className="flex justify-between">
            <span>Wybrana usługa:</span>
            <span className="text-white">
              {services.find(s => s.id === selectedService)?.title || 'Konsultacja ogólna'}
            </span>
          </div>
          {date && (
            <div className="flex justify-between">
              <span>Proponowana data wizyty:</span>
              <span className="text-white">{date}</span>
            </div>
          )}
        </div>

        <button
          onClick={resetForm}
          id="new-quote-request-btn"
          className="px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-white/5 border border-white/15 hover:bg-white/10 transition-all cursor-pointer"
        >
          Wyślij kolejne zapytanie
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 shadow-xl">
      <div className="flex items-center gap-2 mb-6 justify-between">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-sky-500/15 text-sky-400">
            <Sparkles className="w-4 h-4" />
          </span>
          <h3 className="font-sans font-bold text-white text-base">Zarezerwuj termin / Poproś o wycenę</h3>
        </div>
        <span className="text-[10px] text-green-400 font-mono bg-green-500/10 px-2 py-0.5 rounded border border-green-500/20">
          Wycena gratis
        </span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs rounded-lg flex items-center gap-2 font-mono">
            <AlertCircle className="w-4 h-4" />
            <span>{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Name */}
          <div className="space-y-1">
            <label className="text-neutral-400 text-[11px] uppercase font-mono tracking-wider block">Imię i nazwisko *</label>
            <div className="relative">
              <User className="absolute left-3 top-2.5 w-4 h-4 text-neutral-500" />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jan Kowalski"
                className="w-full bg-black/40 border border-white/10 rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-neutral-500/75 focus:outline-none focus:border-white/35 transition-all"
              />
            </div>
          </div>

          {/* Phone */}
          <div className="space-y-1">
            <label className="text-neutral-400 text-[11px] uppercase font-mono tracking-wider block">Numer telefonu *</label>
            <div className="relative">
              <Phone className="absolute left-3 top-2.5 w-4 h-4 text-neutral-500" />
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+48 123 456 789"
                className="w-full bg-black/40 border border-white/10 rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-neutral-500/75 focus:outline-none focus:border-white/35 transition-all font-mono"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Email */}
          <div className="space-y-1">
            <label className="text-neutral-400 text-[11px] uppercase font-mono tracking-wider block">Adres e-mail *</label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 w-4 h-4 text-neutral-500" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jan@kowalski.pl"
                className="w-full bg-black/40 border border-white/10 rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-neutral-500/75 focus:outline-none focus:border-white/35 transition-all font-mono"
              />
            </div>
          </div>

          {/* Date */}
          <div className="space-y-1">
            <label className="text-neutral-400 text-[11px] uppercase font-mono tracking-wider block">Preferowana data wizyty</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-2.5 w-4 h-4 text-neutral-500" />
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-neutral-500/75 focus:outline-none focus:border-white/35 transition-all font-mono"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
          {/* Service Selector */}
          <div className="space-y-1">
            <label className="text-neutral-400 text-[11px] uppercase font-mono tracking-wider block font-medium">Usługa lub kategoria usterki</label>
            <select
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              className="w-full bg-black border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-white/35 transition-all cursor-pointer font-mono"
            >
              <option value="" className="text-neutral-500">Wybierz usługę...</option>
              {services.map(s => (
                <option key={s.id} value={s.id} className="text-white">{s.title}</option>
              ))}
              <option value="other" className="text-white">Inna czynność / Konsultacja indywidualna</option>
            </select>
          </div>
        </div>

        {/* Message Notes */}
        <div className="space-y-1">
          <div className="flex justify-between items-center">
            <label className="text-neutral-400 text-[11px] uppercase font-mono tracking-wider block">
              Opis problemu / Dodatkowe pytania
            </label>
            {preFilledService && (
              <button
                type="button"
                onClick={onClearPreFilled}
                className="text-[10px] text-amber-400 hover:underline cursor-pointer font-mono"
              >
                wyczyść auto-uzupełnienie
              </button>
            )}
          </div>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={4}
            placeholder="np. Słychać metaliczny pisk przy skręcaniu w lewo, zależy mi na naprawie w czwartek popołudniu..."
            className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-neutral-500/75 focus:outline-none focus:border-white/35 transition-all leading-relaxed"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          id="quote-form-submit-btn"
          className="w-full py-3 px-4 rounded-xl text-xs font-bold text-white transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer flex items-center justify-center gap-2 group"
          style={{ backgroundColor: accentColor }}
        >
          <Send className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          Wyślij zapytanie o bezpłatną wycenę
        </button>

        <p className="text-[10px] text-neutral-500 text-center font-mono leading-relaxed">
          Zgodnie z RODO, dane osobowe podane w formularzu będą wykorzystane wyłącznie w celu przygotowania wyceny naprawy samochodu i kontaktu z klientem przez firmę {businessId === 'ams' ? 'AMS Bronowicki' : 'Warsztat Jacek Rakowski'}.
        </p>
      </form>
    </div>
  );
}
