import React, { useState } from 'react';
import { MapPin, Navigation, Compass, ExternalLink, ThumbsUp, CheckCircle2 } from 'lucide-react';

interface InteractiveMapProps {
  name: string;
  street: string;
  city: string;
  zip: string;
  lat: number;
  lng: number;
  phone: string;
  googleMapsLink: string;
  accentColor: string;
}

export default function InteractiveMap({
  name,
  street,
  city,
  zip,
  lat,
  lng,
  phone,
  googleMapsLink,
  accentColor
}: InteractiveMapProps) {
  const [startPoint, setStartPoint] = useState('');
  const [routeBuilt, setRouteBuilt] = useState(false);
  const [copied, setCopied] = useState(false);

  // Google Maps iframe embeds using coordinates in a beautiful responsive layout
  const iframeSrc = `https://maps.google.com/maps?q=${lat},${lng}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

  const handleGetDirections = (e: React.FormEvent) => {
    e.preventDefault();
    if (!startPoint.trim()) return;

    // Build standard google maps direction query
    const origin = encodeURIComponent(startPoint);
    const destination = encodeURIComponent(`${street ? street + ', ' : ''}${zip ? zip + ' ' : ''}${city}`);
    const directionsUrl = `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&travelmode=driving`;
    
    // Open in a new tab safely
    window.open(directionsUrl, '_blank', 'noopener,noreferrer');
    setRouteBuilt(true);
  };

  const handleCopyAddress = () => {
    const textToCopy = `${street ? street + ', ' : ''}${zip ? zip + ' ' : ''}${city}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full bg-white/5 border border-white/10 rounded-2xl overflow-hidden shadow-xl">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Iframe Column */}
        <div className="lg:col-span-7 h-[350px] md:h-[450px] relative w-full bg-neutral-900 border-b lg:border-b-0 lg:border-r border-white/10">
          <iframe
            src={iframeSrc}
            className="w-full h-full border-0 grayscale invert-[0.85] contrast-[1.2]"
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer"
            title={`Mapa lokalizacji ${name}`}
          />
          {/* Subtle marker indicator bottom */}
          <div className="absolute top-4 left-4 bg-black/75 backdrop-blur-md text-white px-3 py-1.5 rounded-lg text-xs font-mono border border-white/10 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
            <span>Mapy Google (Widok satelitarny / Teren)</span>
          </div>
        </div>

        {/* Directions and Info Column */}
        <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="p-2 rounded-lg bg-white/5" style={{ color: accentColor }}>
                <Compass className="w-5 h-5" />
              </span>
              <h3 className="font-sans font-bold text-white text-lg">Informacje o dojeździe</h3>
            </div>

            {/* Address Details */}
            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-neutral-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-white/90 text-sm">Lokalizacja stacjonarna</h4>
                  {street ? (
                    <>
                      <p className="text-neutral-300 text-sm">{street}</p>
                      <p className="text-neutral-400 text-xs font-mono">{zip} {city}</p>
                    </>
                  ) : (
                    <p className="text-neutral-300 text-sm">{city}</p>
                  )}
                </div>
              </div>

              {/* Convenience metrics */}
              <div className="pt-2">
                <h4 className="font-semibold text-white/90 text-xs uppercase font-mono tracking-wider mb-2">Udogodnienia dla klientów</h4>
                <div className="grid grid-cols-2 gap-2">
                  <span className="flex items-center gap-1.5 text-xs text-neutral-300 bg-white/5 py-1 px-2.5 rounded border border-white/5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-green-400 shrink-0" />
                    Wolne terminy
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-neutral-300 bg-white/5 py-1 px-2.5 rounded border border-white/5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-green-400 shrink-0" />
                    Własny parking
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-neutral-300 bg-white/5 py-1 px-2.5 rounded border border-white/5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-green-400 shrink-0" />
                    Klimatyzowany salon
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-neutral-300 bg-white/5 py-1 px-2.5 rounded border border-white/5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-green-400 shrink-0" />
                    Blisko MPK
                  </span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-2 mb-6 items-center">
              <button
                onClick={handleCopyAddress}
                id="copy-address-btn"
                className="px-4 py-2 rounded-lg bg-white/5 border border-white/15 hover:bg-white/10 text-xs text-white transition-all cursor-pointer font-medium min-w-[110px]"
              >
                {copied ? 'Skopiowano!' : 'Kopiuj adres'}
              </button>
              <a
                href={googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                id="google-maps-link"
                className="px-4 py-2 rounded-lg bg-sky-500/10 border border-sky-500/30 hover:bg-sky-500/20 text-xs text-sky-400 transition-all cursor-pointer font-medium inline-flex items-center gap-1.5"
              >
                Otwórz w Mapach Google
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Quick Route Generator */}
          <div className="border-t border-white/10 pt-6">
            <h4 className="font-sans font-semibold text-white text-sm mb-2">Zaplanuj trasę</h4>
            <p className="text-neutral-400 text-xs mb-3">
              Wpisz swoją lokalizację startową (np. dzielnica, ulica lub inne miasto), aby otworzyć nawigację GPS bezpośrednio do nas:
            </p>
            <form onSubmit={handleGetDirections} className="flex gap-2">
              <input
                type="text"
                value={startPoint}
                onChange={(e) => setStartPoint(e.target.value)}
                placeholder="np. Kraków Nowa Huta, Krowodrza..."
                className="flex-1 bg-black/40 border border-white/15 rounded-lg px-3 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-white/40 transition-all font-mono"
              />
              <button
                type="submit"
                id="calculate-route-btn"
                className="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-white/10 hover:bg-white/20 transition-all cursor-pointer flex items-center gap-1"
                style={{ backgroundColor: accentColor + '1F', borderColor: accentColor + '40', color: accentColor }}
              >
                <Navigation className="w-3.5 h-3.5" />
                Trasa
              </button>
            </form>
            {routeBuilt && (
              <p className="text-[10px] text-green-400 mt-2 flex items-center gap-1 font-mono">
                <ThumbsUp className="w-3 h-3" /> Nawigacja została przekierowana do Map Google!
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
