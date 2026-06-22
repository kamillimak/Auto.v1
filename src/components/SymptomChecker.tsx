import { useState } from 'react';
import { ShieldAlert, CheckCircle, Info, ArrowRight, HelpCircle } from 'lucide-react';

interface DiagnosisResult {
  symptom: string;
  likelyCause: string;
  recommendedService: string;
  severity: 'low' | 'medium' | 'high';
  estimatedCost: string;
}

const diagnoses: { [key: string]: DiagnosisResult } = {
  vibration: {
    symptom: 'Drgania kierownicy przy hamowaniu',
    likelyCause: 'Zwichrowane tarcze hamulcowe lub zużyte klocki.',
    recommendedService: 'Wymiana tarcz i klocków, czyszczenie zacisków.',
    severity: 'high',
    estimatedCost: '150 - 350 PLN (plus części)'
  },
  knocking: {
    symptom: 'Stuki w kołach na nierównościach',
    likelyCause: 'Zużyte sworznie wahaczy, łączniki stabilizatora lub amortyzatory.',
    recommendedService: 'Diagnostyka zawieszenia i wymiana zużytych tulei/łączników.',
    severity: 'medium',
    estimatedCost: '100 - 300 PLN'
  },
  smoke: {
    symptom: 'Niebieski dym z rury wydechowej',
    likelyCause: 'Spalanie oleju silnikowego przez zużyte uszczelniacze zaworowe lub pierścienie tłokowe.',
    recommendedService: 'Diagnostyka ciśnienia sprężania i test kompresji silnika.',
    severity: 'high',
    estimatedCost: 'od 200 PLN (diagnoza)'
  },
  ac_weak: {
    symptom: 'Klimatyzacja słabo chłodzi / nieprzyjemny zapach',
    likelyCause: 'Niski poziom czynnika chłodniczego i zanieczyszczona pleśnią chłodnica kabinowa/parownik.',
    recommendedService: 'Pełny serwis klimatyzacji z ozonowaniem i nabiciem czynnika.',
    severity: 'low',
    estimatedCost: '180 - 250 PLN'
  },
  hard_steer: {
    symptom: 'Ciężka praca kierownicy / pisk przy skręcaniu',
    likelyCause: 'Niski poziom płynu wspomagania lub zużyty pasek klinowy napędzający pompę.',
    recommendedService: 'Kontrola szczelności układu, wymiana płynu lub paska.',
    severity: 'medium',
    estimatedCost: '80 - 150 PLN'
  }
};

interface SymptomCheckerProps {
  onAddSymptomToQuote: (symptomName: string, serviceName: string) => void;
  accentColor: string;
}

export default function SymptomChecker({ onAddSymptomToQuote, accentColor }: SymptomCheckerProps) {
  const [selectedSymptom, setSelectedSymptom] = useState<string | null>(null);
  const [added, setAdded] = useState(false);

  const selectedDiagnosis = selectedSymptom ? diagnoses[selectedSymptom] : null;

  const handleAddToForm = () => {
    if (selectedDiagnosis) {
      onAddSymptomToQuote(selectedDiagnosis.symptom, selectedDiagnosis.recommendedService);
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    }
  };

  const severityColors = {
    low: 'text-green-400 bg-green-500/10 border-green-500/20',
    medium: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20',
    high: 'text-rose-400 bg-rose-500/10 border-rose-500/20'
  };

  const severityLabels = {
    low: 'Można jechać (Zalecany przegląd)',
    medium: 'Średni stopień (Zalecana wizyta w ciągu 7 dni)',
    high: 'Pilne! (Niebezpieczeństwo na drodze - zapraszamy jak najszybciej)'
  };

  return (
    <div className="w-full bg-white/5 border border-white/10 rounded-2xl p-6 shadow-lg">
      <div className="flex items-center gap-2 mb-4 justify-between">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-orange-500/15 text-orange-400">
            <HelpCircle className="w-4 h-4" />
          </span>
          <h4 className="font-sans font-bold text-white text-sm">Szybki Asystent Diagnostyki</h4>
        </div>
        <span className="text-[10px] uppercase font-mono text-neutral-400 bg-white/5 px-2 py-0.5 rounded border border-white/5">
          Ekspert On-Line
        </span>
      </div>

      <p className="text-neutral-300 text-xs mb-4">
        Zauważyłeś niepokojące zachowanie swojego samochodu? Wybierz najczęstszy objaw z listy, aby dowiedzieć się, co może być przyczyną pętli awarii oraz sprawdzić szacunkowy koszt usunięcia usterki w naszym warsztacie.
      </p>

      {/* Grid of Symptoms buttons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-6">
        {Object.entries(diagnoses).map(([key, d]) => (
          <button
            key={key}
            onClick={() => { setSelectedSymptom(key); setAdded(false); }}
            className={`w-full text-left p-3 rounded-lg text-xs font-medium border transition-all cursor-pointer flex justify-between items-center ${
              selectedSymptom === key
                ? 'bg-white/10 border-white text-white shadow-md'
                : 'bg-white/5 border-white/10 text-neutral-300 hover:bg-white/10 hover:border-white/25'
            }`}
          >
            <span>{d.symptom}</span>
            <ArrowRight className={`w-3.5 h-3.5 transition-transform ${selectedSymptom === key ? 'translate-x-1' : ''}`} />
          </button>
        ))}
      </div>

      {/* Result Display Panel */}
      {selectedDiagnosis ? (
        <div className="bg-black/40 border border-white/10 rounded-xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
            <h5 className="font-semibold text-white text-xs font-mono uppercase tracking-wider">
              Wstępna rozpoznana diagnoza
            </h5>
            <span className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded border ${severityColors[selectedDiagnosis.severity]}`}>
              {severityLabels[selectedDiagnosis.severity]}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <span className="text-neutral-400 block mb-1">Prawdopodobna przyczyna:</span>
              <p className="text-neutral-200">{selectedDiagnosis.likelyCause}</p>
            </div>
            <div>
              <span className="text-neutral-400 block mb-1">Zalecana usługa:</span>
              <p className="text-neutral-100 font-semibold">{selectedDiagnosis.recommendedService}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-white/5 text-xs">
            <div className="flex items-center gap-1.5 font-mono">
              <span className="text-neutral-400">Orientacyjny koszt robocizny:</span>
              <span className="text-white font-bold">{selectedDiagnosis.estimatedCost}</span>
            </div>

            <button
              onClick={handleAddToForm}
              id="add-to-form-btn"
              className={`px-4 py-2 rounded-lg text-xs font-medium cursor-pointer transition-all flex items-center gap-1.5 ${
                added 
                  ? 'bg-green-600 hover:bg-green-700 text-white' 
                  : 'bg-white text-black hover:bg-neutral-200'
              }`}
            >
              {added ? (
                <>
                  <CheckCircle className="w-3.5 h-3.5" />
                  Dodano do zapytania!
                </>
              ) : (
                <>
                  <Info className="w-3.5 h-3.5" />
                  Dodaj objaw do formularza wyceny
                </>
              )}
            </button>
          </div>
        </div>
      ) : (
        <div className="text-center py-6 border border-dashed border-white/10 rounded-xl text-xs text-neutral-500 flex flex-col items-center justify-center gap-1 font-mono">
          <ShieldAlert className="w-6 h-6 text-neutral-600" />
          <span>Wybierz objaw powyżej, aby zapoznać się z fachową ekspertyzą.</span>
        </div>
      )}
    </div>
  );
}
