import React, { useEffect, useState } from 'react';
import { Moon, Sparkles, Heart, Coffee, BookOpen, RefreshCw } from 'lucide-react';
import { geminiService } from '../services/geminiService';
import { RamadanAdvice } from '../types';

const Dashboard: React.FC = () => {
  const [advice, setAdvice] = useState<RamadanAdvice | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeCategory, setActiveCategory] = useState('عام');

  const categories = [
    { id: 'Spiritual', icon: Moon, label: 'روحانيات' },
    { id: 'Health', icon: Heart, label: 'صحة' },
    { id: 'Suhoor', icon: Coffee, label: 'سحور' },
    { id: 'Quran', icon: BookOpen, label: 'قرآن' },
  ];

  const fetchAdvice = async (category: string) => {
    setLoading(true);
    setActiveCategory(category);
    const data = await geminiService.generateAdvice(category);
    setAdvice(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchAdvice('General');
  }, []);

  return (
    <div className="flex flex-col items-center justify-center space-y-12 py-8 text-center">
      
      {/* Greeting Section */}
      <div className="relative animate-fade-in space-y-6">
        <div className="absolute left-1/2 -top-20 h-40 w-40 -translate-x-1/2 rounded-full bg-ramadan-gold/20 blur-3xl"></div>
        
        <div className="relative animate-float">
            <Moon className="mx-auto h-20 w-20 text-ramadan-gold drop-shadow-lg" strokeWidth={1} />
        </div>

        <div className="space-y-2">
          <h1 className="font-serif text-6xl font-bold text-ramadan-gold md:text-8xl drop-shadow-md">
            رمضان مبارك
          </h1>
          <p className="font-sans text-xl text-ramadan-cream/80 md:text-2xl">
            عسى أن يكون شهر خير وبركة ونور للقلوب.
          </p>
        </div>
      </div>

      {/* Advice Section */}
      <div className="w-full max-w-2xl animate-fade-in">
        <div className="relative overflow-hidden rounded-3xl bg-white/5 p-8 shadow-2xl backdrop-blur-sm ring-1 ring-white/10 transition-all hover:bg-white/10">
          
          <div className="absolute -left-10 -top-10 h-32 w-32 rounded-full bg-ramadan-emerald/10 blur-2xl"></div>

          <div className="relative z-10 flex flex-col items-center space-y-6">
            <div className="flex items-center space-x-2 text-sm font-medium uppercase tracking-widest text-ramadan-gold space-x-reverse">
              <Sparkles className="h-4 w-4" />
              <span>نصيحة اليوم</span>
              <Sparkles className="h-4 w-4" />
            </div>

            {loading ? (
              <div className="flex h-32 items-center justify-center">
                <RefreshCw className="h-8 w-8 animate-spin text-white/50" />
              </div>
            ) : advice ? (
              <div className="space-y-6">
                <p className="font-serif text-2xl leading-relaxed text-white md:text-3xl">
                  "{advice.text}"
                </p>
                {advice.arabicTranslation && (
                  <p className="font-serif text-lg text-ramadan-emerald opacity-90">
                    {advice.arabicTranslation}
                  </p>
                )}
                <div className="mt-4 inline-block rounded-full bg-white/10 px-4 py-1 text-xs text-gray-400">
                  التصنيف: {advice.category}
                </div>
              </div>
            ) : (
              <p className="text-gray-400">اختر موضوعاً بالأسفل للحصول على نصيحة.</p>
            )}
          </div>
        </div>

        {/* Interaction Buttons */}
        <div className="mt-8">
            <p className="mb-4 text-sm text-gray-400">اطلب نصيحة عن:</p>
            <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
                <button
                key={cat.id}
                onClick={() => fetchAdvice(cat.id)}
                className={`group flex items-center space-x-2 space-x-reverse rounded-full px-6 py-3 transition-all ${
                    activeCategory === cat.id
                    ? 'bg-ramadan-gold text-ramadan-dark shadow-[0_0_20px_rgba(251,191,36,0.3)]'
                    : 'bg-white/5 text-gray-300 hover:bg-white/10'
                }`}
                >
                <cat.icon className={`h-4 w-4 ${activeCategory === cat.id ? 'stroke-2' : ''}`} />
                <span className="font-medium">{cat.label}</span>
                </button>
            ))}
            <button
                onClick={() => fetchAdvice('Random Wisdom')}
                className="group flex items-center space-x-2 space-x-reverse rounded-full bg-ramadan-emerald/20 px-6 py-3 text-ramadan-emerald ring-1 ring-ramadan-emerald/50 transition-all hover:bg-ramadan-emerald hover:text-white"
            >
                <RefreshCw className="h-4 w-4 transition-transform group-hover:rotate-180" />
                <span className="font-medium">فاجئني</span>
            </button>
            </div>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;