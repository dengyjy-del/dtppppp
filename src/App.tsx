import { AnimatePresence, motion } from 'motion/react';
import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, HardHat, Pickaxe, MapPin, CheckCircle2, TrendingUp, AlertTriangle } from 'lucide-react';

const slides = [
  {
    id: 1,
    title: 'GEOTECHNICAL HORIZONS',
    subtitle: 'Bearing Capacity of Gravelly Soils using DPT',
    style: 'bg-[#DE5533] text-white',
    content: (
      <div className="flex flex-col items-start justify-center h-full">
        <h1 className="text-7xl md:text-8xl font-black uppercase tracking-tight leading-none mb-6">
          SOIL <br /> BEARING <br /> CAPACITY
        </h1>
        <div className="w-24 h-2 bg-white mb-6"></div>
        <p className="text-xl md:text-2xl font-medium max-w-2xl">
          Evaluation of bearing capacity and settlement using the Chinese dynamic penetration test
        </p>
      </div>
    ),
  },
  {
    id: 2,
    title: 'THE PROBLEM',
    subtitle: 'Why standard tests fail',
    style: 'bg-[#36454F] text-white',
    content: (
      <div className="flex flex-col md:flex-row gap-12 items-center h-full">
        <div className="flex-1">
          <h2 className="text-5xl font-black uppercase mb-10 leading-tight">
            TRADITIONAL METHODS <span className="text-[#DE5533]">REACH REFUSAL</span>
          </h2>
          <ul className="space-y-6 text-xl">
            <li className="flex items-center gap-4 border-b border-gray-600 pb-4">
              <span className="text-[#DE5533]"><AlertTriangle size={32} /></span>
              <span>Gravelly soils have good capacity but are <b>hard to evaluate</b>.</span>
            </li>
            <li className="flex items-center gap-4 border-b border-gray-600 pb-4">
              <span className="text-[#DE5533]"><AlertTriangle size={32} /></span>
              <span>Standard tests (DCP, SPT, CPT) hit large particles.</span>
            </li>
            <li className="flex items-center gap-4">
              <span className="text-[#DE5533]"><AlertTriangle size={32} /></span>
              <span>Refusal at shallow depths makes correlations unreliable.</span>
            </li>
          </ul>
        </div>
        <div className="flex-1 flex justify-center opacity-80 mt-10 md:mt-0">
          <div className="w-64 h-64 border-8 border-[#DE5533] rounded-full flex items-center justify-center relative">
            <span className="text-6xl font-black">SPT/CPT</span>
            <div className="absolute w-full h-2 bg-[#DE5533] rotate-45"></div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 3,
    title: 'THE SOLUTION',
    subtitle: 'Chinese Dynamic Penetration Test',
    style: 'bg-[#F5F5F0] text-[#36454F]',
    content: (
      <div className="flex flex-col h-full justify-center">
        <h2 className="text-5xl font-black uppercase mb-12">
          THE <span className="text-[#DE5533]">CHINESE DPT</span> ADVANTAGE
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 border-l-8 border-[#DE5533] shadow-lg">
            <Pickaxe size={48} className="text-[#DE5533] mb-6" />
            <h3 className="text-2xl font-black uppercase mb-4">WIDER CONE</h3>
            <p className="text-lg">Standardised 74 mm cone. 50% larger than SPT, 102% larger than CPT.</p>
          </div>
          <div className="bg-white p-8 border-l-8 border-[#DE5533] shadow-lg">
            <CheckCircle2 size={48} className="text-[#DE5533] mb-6" />
            <h3 className="text-2xl font-black uppercase mb-4">PROVEN METHOD</h3>
            <p className="text-lg">Widely used in Chinese geotechnical practices since the 1970s.</p>
          </div>
          <div className="bg-white p-8 border-l-8 border-[#DE5533] shadow-lg">
            <TrendingUp size={48} className="text-[#DE5533] mb-6" />
            <h3 className="text-2xl font-black uppercase mb-4">RELIABLE DATA</h3>
            <p className="text-lg">Overcomes large particle interference for consistent penetration resistance.</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 4,
    title: 'NEW ZEALAND METHOD',
    subtitle: 'Heavy DPT Adaptation',
    style: 'bg-[#DE5533] text-white',
    content: (
      <div className="flex flex-col md:flex-row h-full items-center gap-12">
        <div className="flex-1">
          <h2 className="text-6xl font-black uppercase mb-8 leading-none">
            ADAPTING <br /> FOR <span className="text-[#36454F]">ECONOMY</span>
          </h2>
          <div className="bg-[#36454F] p-6 mb-6">
            <h3 className="text-xl font-bold uppercase text-[#DE5533] mb-2">TRADITIONAL (Extra-Heavy)</h3>
            <p className="text-lg">Uses a 120 kg hammer with 1000 mm free-fall.</p>
          </div>
          <div className="bg-white text-[#36454F] p-6">
            <h3 className="text-xl font-bold uppercase text-[#DE5533] mb-2">NEW ZEALAND (Heavy DPT)</h3>
            <p className="text-lg">Uses a standard 63.5 kg SPT-hammer with 760 mm free-fall.</p>
          </div>
        </div>
        <div className="flex-1 flex justify-center">
            <HardHat size={250} className="text-[#36454F] opacity-90 drop-shadow-2xl" />
        </div>
      </div>
    ),
  },
  {
    id: 5,
    title: 'CALCULATIONS',
    subtitle: 'Energy Conversion & Settlement',
    style: 'bg-[#36454F] text-white',
    content: (
      <div className="flex flex-col h-full justify-center">
        <h2 className="text-5xl font-black uppercase mb-10">
          CONVERTING <span className="text-[#DE5533]">ENERGY</span> TO DESIGN
        </h2>
        
        <div className="space-y-8">
          <div className="flex items-start gap-6 border-b border-gray-600 pb-6">
            <div className="bg-[#DE5533] text-white text-2xl font-black px-4 py-2 mt-1">01</div>
            <div>
              <h3 className="text-2xl font-bold uppercase mb-2">Energy Conservation</h3>
              <p className="text-xl text-gray-300">Convert standard 63.5kg blow counts to 120kg equivalent using an energy transfer ratio (ETR).</p>
            </div>
          </div>
          <div className="flex items-start gap-6 border-b border-gray-600 pb-6">
            <div className="bg-[#DE5533] text-white text-2xl font-black px-4 py-2 mt-1">02</div>
            <div>
              <h3 className="text-2xl font-bold uppercase mb-2">Bearing Capacity</h3>
              <p className="text-xl text-gray-300">Use established Chinese Design Code formulas ($fk$) based on corrected extra-heavy blow counts.</p>
            </div>
          </div>
          <div className="flex items-start gap-6">
            <div className="bg-[#DE5533] text-white text-2xl font-black px-4 py-2 mt-1">03</div>
            <div>
              <h3 className="text-2xl font-bold uppercase mb-2">Settlement Evaluation</h3>
              <p className="text-xl text-gray-300">Calculate constrained modulus ($E_0$) to estimate immediate foundation settlement (elasticity theory).</p>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 6,
    title: 'CASE STUDY',
    subtitle: 'Blenheim Site Findings',
    style: 'bg-[#F5F5F0] text-[#36454F]',
    content: (
      <div className="flex flex-col md:flex-row h-full w-full items-center gap-10">
        <div className="flex-1 w-full">
            <div className="bg-[#36454F] text-white p-10 h-full w-full shadow-xl relative overflow-hidden">
                <MapPin size={120} className="absolute -right-10 -bottom-10 text-gray-600 opacity-20" />
                <h2 className="text-5xl font-black uppercase mb-8">
                  RESULTS FROM <span className="text-[#DE5533]">BLENHEIM</span>
                </h2>
                <ul className="space-y-6 text-xl font-medium">
                  <li>• Tested in alluvial gravelly deposits.</li>
                  <li>• Heavy DPT successfully driven through profiles.</li>
                  <li>• Modeled 1m circular and square foundations.</li>
                  <li>• Under 50 kPa load: Settlement of just 4-5 mm.</li>
                </ul>
            </div>
        </div>
      </div>
    ),
  },
  {
    id: 7,
    title: 'CONCLUSION',
    subtitle: 'Final Takeaways',
    style: 'bg-[#DE5533] text-white',
    content: (
      <div className="flex flex-col h-full justify-center text-center px-10">
        <h2 className="text-6xl font-black uppercase mb-12 drop-shadow-lg">
          A PRACTICAL TOOL <br /> FOR <span className="text-[#36454F]">FOUNDATION DESIGN</span>
        </h2>
        <div className="grid grid-cols-2 gap-8 text-left max-w-4xl mx-auto">
            <div className="bg-white/10 p-6 border-l-4 border-[#36454F]">
                <h3 className="text-xl font-bold uppercase mb-2">Overcomes Limits</h3>
                <p>Bypasses refusal issues of standard CPT/SPT in large gravels.</p>
            </div>
            <div className="bg-white/10 p-6 border-l-4 border-[#36454F]">
                <h3 className="text-xl font-bold uppercase mb-2">Economical</h3>
                <p>Uses widespread standard 63.5 kg equipment.</p>
            </div>
            <div className="bg-white/10 p-6 border-l-4 border-[#36454F]">
                <h3 className="text-xl font-bold uppercase mb-2">Reliable Estimates</h3>
                <p>Provides robust bearing capacity and settlement data.</p>
            </div>
            <div className="bg-white/10 p-6 border-l-4 border-[#36454F]">
                <h3 className="text-xl font-bold uppercase mb-2">Safe Design</h3>
                <p>Essential for structural integrity in challenging soils.</p>
            </div>
        </div>
      </div>
    ),
  },
  {
    id: 8,
    title: 'Q & A',
    subtitle: 'Architecture & Construction Plan Presentation',
    style: 'bg-[#36454F] text-white',
    content: (
      <div className="flex flex-col items-center justify-center h-full text-center">
        <h2 className="text-8xl font-black uppercase mb-6 text-[#DE5533]">
          THANK YOU
        </h2>
        <h3 className="text-4xl font-bold uppercase mb-12">FOR YOUR ATTENTION</h3>
        
        <p className="text-xl max-w-2xl text-gray-400">
          We welcome any questions regarding the DPT methodology, energy conversions, or field data.
        </p>
      </div>
    ),
  }
];

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1 < slides.length ? prev + 1 : prev));
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 >= 0 ? prev - 1 : prev));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const slide = slides[currentSlide];

  return (
    <div className="h-screen w-full flex flex-col bg-black overflow-hidden font-sans select-none">
      {/* Main presentation area */}
      <div className="flex-1 relative mx-auto w-full max-w-7xl aspect-[16/9] shadow-2xl flex flex-col my-auto overflow-hidden">
        
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className={`absolute inset-0 w-full h-full flex flex-col ${slide.style}`}
          >
            {/* Header (hidden on first and last slide for impact) */}
            {currentSlide !== 0 && currentSlide !== slides.length - 1 && (
              <div className="flex items-center gap-4 py-8 px-12 opacity-90 border-b border-current/10">
                <div className={`w-6 h-6 bg-current flex-shrink-0 ${currentSlide % 2 !== 0 ? 'bg-[#DE5533]' : 'bg-[#36454F]'}`}></div>
                <h4 className="font-black tracking-widest uppercase text-sm">{slide.title}</h4>
              </div>
            )}

            {/* Slide Content */}
            <div className={`flex-1 px-12 md:px-20 ${currentSlide === 0 || currentSlide === slides.length - 1 ? 'py-12' : 'py-8'}`}>
              {slide.content}
            </div>

            {/* Slide Number */}
            <div className="absolute bottom-8 right-12 font-bold text-2xl opacity-50">
              {slide.id}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Global UI Overlays */}
        <div className="absolute inset-y-0 left-0 flex items-center px-4">
          <button 
            onClick={handlePrev}
            disabled={currentSlide === 0}
            className="p-3 bg-black/20 hover:bg-black/40 text-white rounded-full transition-opacity disabled:opacity-0"
            aria-label="Previous Slide"
          >
            <ChevronLeft size={32} />
          </button>
        </div>
        <div className="absolute inset-y-0 right-0 flex items-center px-4">
          <button 
            onClick={handleNext}
            disabled={currentSlide === slides.length - 1}
            className="p-3 bg-black/20 hover:bg-black/40 text-white rounded-full transition-opacity disabled:opacity-0"
            aria-label="Next Slide"
          >
            <ChevronRight size={32} />
          </button>
        </div>
      </div>
      
      {/* Progress Bar */}
      <div className="h-1.5 w-full bg-gray-900 absolute bottom-0 left-0">
        <div 
          className="h-full bg-[#DE5533] transition-all duration-300 ease-in-out"
          style={{ width: `${((currentSlide) / (slides.length - 1)) * 100}%` }}
        />
      </div>
    </div>
  );
}
