import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative hero-kraft-pattern pt-16 pb-24 md:pt-24 md:pb-36 border-b-2 border-ink overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center relative z-10">
        
        {/* Left text column */}
        <div className="md:col-span-7 flex flex-col items-start text-left">
          
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-moss-dark bg-cream/70 border border-ink/10 px-3 py-1 rounded-full mb-6">
            100% Biodegradable & Locally Manufactured
          </span>
          
          <h2 className="font-serif font-bold text-4xl sm:text-5xl lg:text-6xl text-ink leading-tight tracking-tight mb-6">
            Say No to Plastic. <br />
            Choose Strong <span className="underline decoration-stamp-red decoration-wavy underline-offset-4">Paper Bags</span>.
          </h2>
          
          <p className="font-sans text-base sm:text-lg text-ink/80 max-w-xl leading-relaxed mb-8">
            Made right here in Basavapatna, Hassan District, our durable kraft paper bags help retail shops, bakeries, grocery stores, and hotels run smoothly while meeting government plastic-ban guidelines. Strong handles, reliable load capacity, and straightforward village-first pricing.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <a
              href="#products"
              className="inline-flex items-center justify-center gap-2 bg-moss hover:bg-moss-dark text-cream font-serif font-semibold text-base py-3.5 px-6 rounded border-2 border-ink shadow-[4px_4px_0px_0px_#2b2118] hover:shadow-[2px_2px_0px_0px_#2b2118] hover:translate-x-[2px] hover:translate-y-[2px] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all duration-150"
            >
              View Price List
              <ArrowRight className="w-5 h-5" />
            </a>
            
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-cream hover:bg-cream/90 text-ink font-serif font-semibold text-base py-3.5 px-6 rounded border-2 border-ink shadow-[4px_4px_0px_0px_#2b2118] hover:shadow-[2px_2px_0px_0px_#2b2118] hover:translate-x-[2px] hover:translate-y-[2px] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all duration-150"
            >
              Visit the Shop
            </a>
          </div>
        </div>

        {/* Right illustration column */}
        <div className="md:col-span-5 flex justify-center items-center">
          <svg 
            viewBox="0 0 320 380" 
            className="w-full max-w-[280px] sm:max-w-[320px] h-auto drop-shadow-[8px_8px_16px_rgba(43,33,24,0.15)]" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Handles */}
            <path d="M120 70 C120 20, 200 20, 200 70" stroke="#947047" strokeWidth="7" strokeLinecap="round" fill="none" />
            <path d="M130 70 C130 30, 190 30, 190 70" stroke="#6b4e2f" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.6" />
            
            {/* Bag Body shadow / back side */}
            <path d="M70 70 L250 70 L270 330 L50 330 Z" fill="#ab875a" />
            
            {/* Bag Front Fold / Side Pleat */}
            <path d="M70 70 L110 70 L95 330 L50 330 Z" fill="#917047" opacity="0.8" />
            
            {/* Main Front Panel */}
            <path d="M110 70 L250 70 L270 330 L95 330 Z" fill="#cfae7b" />
            
            {/* Bag Lip / Top Fold */}
            <path d="M70 70 L250 70 L255 85 L65 85 Z" fill="#e2d2b5" />
            <path d="M70 70 L110 70 L108 85 L65 85 Z" fill="#baa079" />
            
            {/* Bottom shadow/seal fold */}
            <path d="M50 330 L270 330 L260 340 L60 340 Z" fill="#755633" opacity="0.9" />

            {/* Rotated SPK Stamp on front panel */}
            <g transform="translate(178, 200) rotate(-12)">
              <circle cx="0" cy="0" r="42" stroke="#a33a2c" strokeWidth="3" strokeDasharray="6 3" fill="none" />
              <circle cx="0" cy="0" r="36" stroke="#a33a2c" strokeWidth="1" fill="none" opacity="0.4" />
              <text x="0" y="6" fontFamily="Fraunces, Georgia, serif" fontWeight="800" fontSize="22" fill="#a33a2c" textAnchor="middle" letterSpacing="1">SPK</text>
              <text x="0" y="21" fontFamily="Space Mono, monospace" fontSize="8" fill="#a33a2c" textAnchor="middle" letterSpacing="0.5">BASAVAPATNA</text>
            </g>
          </svg>
        </div>
      </div>

      {/* Jagged Torn-Paper Edge Divider */}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none z-10 pointer-events-none select-none">
        <svg 
          viewBox="0 0 1200 24" 
          className="relative block w-full h-[24px] text-cream fill-current" 
          preserveAspectRatio="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M0,0 L12,8 L24,2 L38,10 L50,4 L62,12 L75,3 L88,9 L100,5 L112,11 L125,2 L138,8 L150,4 L162,12 L175,3 L188,9 L200,5 L212,11 L225,2 L238,8 L250,4 L262,12 L275,3 L288,9 L300,5 L312,11 L325,2 L338,8 L350,4 L362,12 L375,3 L388,9 L400,5 L412,11 L425,2 L438,8 L450,4 L462,12 L475,3 L488,9 L500,5 L512,11 L525,2 L538,8 L550,4 L562,12 L575,3 L588,9 L600,5 L612,11 L625,2 L638,8 L650,4 L662,12 L675,3 L688,9 L700,5 L712,11 L725,2 L738,8 L750,4 L762,12 L775,3 L788,9 L800,5 L812,11 L825,2 L838,8 L850,4 L862,12 L875,3 L888,9 L900,5 L912,11 L925,2 L938,8 L950,4 L962,12 L975,3 L988,9 L1000,5 L1012,11 L1025,2 L1038,8 L1050,4 L1062,12 L1075,3 L1088,9 L1100,5 L1112,11 L1125,2 L1138,8 L1150,4 L1162,12 L1175,3 L1188,9 L1200,0 L1200,24 L0,24 Z" />
        </svg>
      </div>
    </section>
  );
}
