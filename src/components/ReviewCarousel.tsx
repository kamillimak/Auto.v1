import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, Pause, Play, Quote } from 'lucide-react';
import { Review } from '../data';

interface ReviewCarouselProps {
  reviews: Review[];
  accentColor: string;
}

export default function ReviewCarousel({ reviews, accentColor }: ReviewCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [filterRating, setFilterRating] = useState<number | 'all'>('all');
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const filteredReviews = filterRating === 'all' 
    ? reviews 
    : reviews.filter(r => r.rating === filterRating);

  // Safely grab the current review
  const currentReview = filteredReviews[currentIndex] || filteredReviews[0] || reviews[0];

  useEffect(() => {
    // Reset index if filter changes
    setCurrentIndex(0);
    setProgress(0);
  }, [filterRating]);

  // Handle auto rotation animation tick
  useEffect(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);

    if (isPlaying && filteredReviews.length > 1) {
      const stepTime = 50; // ms
      const totalTime = 6000; // 6 seconds per review
      const steps = totalTime / stepTime;
      let currentStep = 0;

      progressIntervalRef.current = setInterval(() => {
        currentStep++;
        const newProgress = (currentStep / steps) * 100;
        setProgress(newProgress);

        if (currentStep >= steps) {
          setProgress(0);
          setCurrentIndex((prev) => (prev + 1) % filteredReviews.length);
          currentStep = 0;
        }
      }, stepTime);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    };
  }, [isPlaying, currentIndex, filteredReviews.length]);

  const handleNext = () => {
    setProgress(0);
    setCurrentIndex((prev) => (prev + 1) % filteredReviews.length);
  };

  const handlePrev = () => {
    setProgress(0);
    setCurrentIndex((prev) => (prev - 1 + filteredReviews.length) % filteredReviews.length);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  if (filteredReviews.length === 0) {
    return (
      <div className="text-center py-8 text-neutral-400 font-mono">
        Brak opinii o wybranej ocenie.
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col items-center">
      {/* Filters */}
      <div className="flex items-center gap-2 mb-6 flex-wrap justify-center text-xs font-mono">
        <span className="text-neutral-400">Filtruj oceny:</span>
        <button
          onClick={() => setFilterRating('all')}
          className={`px-3 py-1.5 rounded-full transition-all border ${
            filterRating === 'all'
              ? 'border-neutral-200 text-white bg-white/10'
              : 'border-white/10 text-neutral-400 hover:text-white hover:bg-white/5'
          }`}
        >
          Wszystkie 10 (Google)
        </button>
        <button
          onClick={() => setFilterRating(5)}
          className={`px-3 py-1.5 rounded-full flex items-center gap-1 transition-all border ${
            filterRating === 5
              ? 'border-yellow-400/50 text-yellow-400 bg-yellow-500/10'
              : 'border-white/10 text-neutral-400 hover:text-white hover:bg-white/5'
          }`}
        >
          5 <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-500" />
        </button>
      </div>

      {/* Main Review Card Box */}
      <div className="w-full relative min-h-[280px] md:min-h-[220px] bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-6 md:p-8 flex flex-col justify-between overflow-hidden shadow-xl shadow-black/20">
        
        {/* Floating Background Accent */}
        <div 
          className="absolute right-4 top-4 opacity-5 pointer-events-none"
          style={{ color: accentColor }}
        >
          <Quote className="w-24 h-24 stroke-[1.5]" />
        </div>

        {/* Carousel Content */}
        <div className="relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentReview.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="flex flex-col h-full"
            >
              {/* Star Rating and Platform Stamp */}
              <div className="flex items-center justify-between gap-4 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < currentReview.rating
                          ? 'fill-yellow-400 text-yellow-500'
                          : 'text-neutral-600'
                      }`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-2 text-xs font-mono text-neutral-400 bg-white/5 py-1 px-3 rounded-md border border-white/10">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  Opinia zweryfikowana
                  <span 
                    className="font-bold text-[10px] uppercase ml-1 px-1.5 py-0.5 rounded text-white bg-blue-600"
                  >
                    Google
                  </span>
                </div>
              </div>

              {/* Review Text */}
              <p className="text-neutral-100 text-base md:text-lg leading-relaxed italic mb-6 text-left">
                &ldquo;{currentReview.text}&rdquo;
              </p>

              {/* Author & Info */}
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/10">
                <div className="flex items-center gap-3">
                  <div 
                    className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white shadow-inner"
                    style={{ backgroundColor: accentColor }}
                  >
                    {currentReview.avatar}
                  </div>
                  <div>
                    <h4 className="font-semibold text-white/90 text-sm md:text-base text-left">
                      {currentReview.author}
                    </h4>
                    <p className="text-xs text-neutral-400 text-left font-mono">
                      Klient usługi • Google Maps Reviews
                    </p>
                  </div>
                </div>
                <span className="text-xs text-neutral-400 font-mono">
                  {currentReview.relativeTime}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dynamic Rotation Progress Bar */}
        <div className="absolute bottom-0 left-0 w-full h-[3px] bg-white/5">
          <div 
            className="h-full transition-all duration-75 ease-linear"
            style={{ 
              width: `${isPlaying ? progress : 0}%`, 
              backgroundColor: accentColor 
            }}
          />
        </div>
      </div>

      {/* Controls panel */}
      <div className="flex items-center justify-between w-full mt-4 text-xs font-mono text-neutral-400 px-2 select-none">
        <span className="text-xs">
          Pozycja: <strong className="text-white">{(currentIndex + 1).toString().padStart(2, '0')}</strong> / <strong className="text-neutral-500">{filteredReviews.length.toString().padStart(2, '0')}</strong>
        </span>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrev}
            id="review-prev-btn"
            className="p-2 rounded-lg border border-white/10 bg-white/5 hover:border-white/30 hover:bg-white/10 text-white transition-all cursor-pointer"
            title="Poprzednia opinia"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          
          <button
            onClick={togglePlay}
            id="review-play-pause-btn"
            className="p-2 rounded-lg border border-white/10 bg-white/5 hover:border-white/30 hover:bg-white/10 text-white transition-all flex items-center gap-1.5 cursor-pointer"
            title={isPlaying ? "Wstrzymaj autorotację" : "Włącz autorotację"}
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5 fill-white text-white" />
                <span className="text-[10px] uppercase hidden md:inline">Aktywna</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-white text-white" />
                <span className="text-[10px] uppercase hidden md:inline">Pauza</span>
              </>
            )}
          </button>

          <button
            onClick={handleNext}
            id="review-next-btn"
            className="p-2 rounded-lg border border-white/10 bg-white/5 hover:border-white/30 hover:bg-white/10 text-white transition-all cursor-pointer"
            title="Następna opinia"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
