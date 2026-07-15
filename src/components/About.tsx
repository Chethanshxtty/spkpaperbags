export default function About() {
  return (
    <section className="bg-cream border-y-2 border-ink py-16 md:py-20 paper-texture">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
        
        {/* Left Column: Text & Stats */}
        <div className="md:col-span-8 flex flex-col items-start text-left">
          <h3 className="font-serif font-bold text-2xl md:text-3xl text-ink mb-4">
            Village-First, Locally Made Packaging
          </h3>
          <p className="font-sans text-base text-ink/80 leading-relaxed max-w-2xl">
            SPK Paper Bags is proud to serve the shops and residents of Basavapatna and Hassan District. We manufacture our paper bags locally, supporting village commerce by keeping pricing fair and accessibility simple. Our mission is to supply every tea stall, bakery, grocery shop, and clothing retailer with high-strength, reliable bags that protect our environment and comply fully with local environmental guidelines.
          </p>

          {/* Stats Callouts */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 w-full">
            {/* Stat 1 */}
            <div className="bg-[#f0e7d0] border border-ink/20 rounded p-4 flex flex-col items-center sm:items-start text-center sm:text-left">
              <span className="font-mono font-bold text-2xl text-moss">7+</span>
              <span className="font-mono text-xs text-ink/70 font-semibold uppercase tracking-wider mt-1">
                Bag Varieties
              </span>
            </div>
            {/* Stat 2 */}
            <div className="bg-[#f0e7d0] border border-ink/20 rounded p-4 flex flex-col items-center sm:items-start text-center sm:text-left">
              <span className="font-mono font-bold text-2xl text-stamp-red">₹2</span>
              <span className="font-mono text-xs text-ink/70 font-semibold uppercase tracking-wider mt-1">
                Starting Per Piece
              </span>
            </div>
            {/* Stat 3 */}
            <div className="bg-[#f0e7d0] border border-ink/20 rounded p-4 flex flex-col items-center sm:items-start text-center sm:text-left">
              <span className="font-mono font-bold text-2xl text-ink">573113</span>
              <span className="font-mono text-xs text-ink/70 font-semibold uppercase tracking-wider mt-1">
                Basavapatna PIN
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Simple 2-Shape SVG */}
        <div className="md:col-span-4 flex justify-center items-center">
          <div className="relative p-6 bg-cream border border-ink/10 rounded-xl">
            <svg 
              viewBox="0 0 200 200" 
              className="w-44 h-44 sm:w-48 sm:h-48 drop-shadow-md select-none pointer-events-none" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Shape 1: Kraft Paper Sheet (Brown) */}
              <rect 
                x="35" 
                y="35" 
                width="95" 
                height="125" 
                rx="6" 
                transform="rotate(-8 82.5 97.5)" 
                fill="#cfae7b" 
                stroke="#2b2118" 
                strokeWidth="2.5" 
              />
              <line x1="50" y1="65" x2="110" y2="57" stroke="#2b2118" strokeWidth="2" strokeDasharray="3 3" />
              <line x1="46" y1="95" x2="106" y2="87" stroke="#2b2118" strokeWidth="2" strokeDasharray="3 3" />
              <line x1="42" y1="125" x2="102" y2="117" stroke="#2b2118" strokeWidth="2" strokeDasharray="3 3" />
              
              {/* Shape 2: Green Eco Leaf (Moss) */}
              <path 
                d="M92 50 C115 40, 165 62, 155 115 C145 145, 112 155, 92 135 C72 115, 82 72, 92 50 Z" 
                fill="#45573a" 
                stroke="#2b2118" 
                strokeWidth="2.5" 
              />
              {/* Leaf Vein */}
              <path 
                d="M92 135 C112 110, 122 95, 132 75" 
                stroke="#f6efdd" 
                strokeWidth="2" 
                strokeLinecap="round" 
              />
            </svg>
          </div>
        </div>

      </div>
    </section>
  );
}
