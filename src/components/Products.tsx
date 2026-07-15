interface Product {
  name: string;
  spec: string;
  desc: string;
  pricePerPiece: string;
  pricePerKg: string;
  pcsPerKg: string;
  badge?: {
    text: string;
    type: 'best' | 'printed';
  };
  colorClass: string;
  imageSrc?: string;
}

export default function Products() {
  const productsList: Product[] = [
    {
      name: 'Grocery Kraft Bag – Small',
      spec: '20×25 cm · Flat Handle',
      desc: 'Perfect for small bakeries, medical stores, and tea stalls.',
      pricePerPiece: '₹2.50',
      pricePerKg: '₹95.00',
      pcsPerKg: '~55',
      badge: { text: 'Best Seller', type: 'best' },
      colorClass: 'bg-[#d8b98f]',
    },
    {
      name: 'Grocery Kraft Bag – Medium',
      spec: '30×35 cm · Flat Handle',
      desc: 'Standard size ideal for provision stores and vegetable vendors.',
      pricePerPiece: '₹4.00',
      pricePerKg: '₹100.00',
      pcsPerKg: '~35',
      colorClass: 'bg-[#cfad7c]',
    },
    {
      name: 'Twisted Handle Kraft Bag — Large',
      spec: '40×30×15 cm · Gusseted',
      desc: 'Gusseted, 40×30×15 cm, rope-twisted handles. For boutique & bulk grocery buying.',
      pricePerPiece: '₹8.00',
      pricePerKg: '₹115.00',
      pcsPerKg: '~20',
      colorClass: 'bg-[#c39e6e]',
      imageSrc: '/images/twisted-handle-kraft-bag-front.png',
    },
    {
      name: 'Food Takeaway Bag',
      spec: '15×20 cm · Greaseproof',
      desc: 'Oil-resistant paper bag for hot snacks, samosas, and bakeries.',
      pricePerPiece: '₹3.00',
      pricePerKg: '₹120.00',
      pcsPerKg: '~50',
      colorClass: 'bg-[#faf8f4] border border-ink/10',
    },
    {
      name: 'Printed Gift Bag',
      spec: '20×25 cm · Festive Design',
      desc: 'Decorative pattern bags for weddings, festivals, and special gifts.',
      pricePerPiece: '₹9.00',
      pricePerKg: '₹160.00',
      pcsPerKg: '~28',
      badge: { text: 'Printed', type: 'printed' },
      colorClass: 'bg-gradient-to-br from-[#df8f82] to-[#a33a2c]',
    },
    {
      name: 'Grain & Flour Pouch',
      spec: '1kg Capacity · Self-Standing',
      desc: 'Wide-bottom pouch suitable for grains, flour, pulses, and powders.',
      pricePerPiece: '₹5.00',
      pricePerKg: '₹105.00',
      pcsPerKg: '~30',
      colorClass: 'bg-[#bba078]',
    },
  ];

  return (
    <section id="products" className="py-20 md:py-28 px-4 bg-kraft-light paper-texture">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <span className="font-mono text-xs uppercase tracking-wider text-moss font-semibold">
            Retail & Wholesale Catalog
          </span>
          <h3 className="font-serif font-bold text-3xl md:text-4xl lg:text-5xl text-ink mt-2">
            Our Product Range & Prices
          </h3>
          <p className="font-sans text-base text-ink/75 max-w-xl mx-auto mt-4 leading-relaxed">
            Choose from our standard sizes available by the individual piece, or order by the weight for the best rates.
          </p>
        </div>

        {/* 3-Column Price-Tag Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {productsList.map((product, index) => (
            <div
              key={index}
              className="bg-cream border-2 border-ink rounded-xl p-6 relative overflow-hidden shadow-[4px_4px_0px_0px_#2b2118] flex flex-col justify-between group min-h-[360px]"
            >
              {/* String & Punched Hole */}
              <div className="absolute top-0 right-7 w-0.5 h-4 border-r-2 border-dashed border-ink/40"></div>
              <div className="absolute top-4 right-5 w-4 h-4 rounded-full bg-kraft-light border-2 border-ink shadow-inner"></div>

              {/* Card Main Body */}
              <div>
                
                {/* Badges */}
                <div className="mb-4 flex items-center gap-2">
                  {product.badge && (
                    <span
                      className={`font-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border border-ink shadow-[1px_1px_0px_0px_#2b2118] ${
                        product.badge.type === 'best'
                          ? 'bg-moss text-cream'
                          : 'bg-stamp-red text-cream'
                      }`}
                    >
                      {product.badge.text}
                    </span>
                  )}
                  <span className="font-mono text-[10px] text-ink/60 uppercase tracking-tight">
                    {product.spec}
                  </span>
                </div>

                {/* Image or Color Swatch Block */}
                {product.imageSrc ? (
                  <img
                    src={product.imageSrc}
                    alt="Twisted handle kraft shopping bag"
                    className="w-full h-24 rounded-md mb-4 object-cover border border-ink/10 shadow-sm"
                  />
                ) : (
                  <div className={`w-full h-24 rounded-md mb-4 shadow-[2px_2px_0px_0px_#2b2118_inset] ${product.colorClass}`}></div>
                )}

                {/* Product Text */}
                <h4 className="font-serif font-bold text-lg md:text-xl text-ink leading-tight mb-2">
                  {product.name}
                </h4>
                <p className="font-sans text-sm text-ink/80 leading-relaxed mb-6">
                  {product.desc}
                </p>
              </div>

              {/* Price Details Block with Dashed Line Above */}
              <div>
                <hr className="border-t-2 border-dashed border-ink/20 my-4" />
                <div className="flex flex-col gap-1">
                  
                  {/* Prices */}
                  <div className="flex items-baseline justify-between font-mono text-sm">
                    <span className="text-ink/70">Per Piece:</span>
                    <span className="font-bold text-base text-ink">{product.pricePerPiece}</span>
                  </div>
                  
                  <div className="flex items-baseline justify-between font-mono text-sm">
                    <span className="text-ink/70">Per Kilogram:</span>
                    <span className="font-bold text-base text-moss-dark">{product.pricePerKg}</span>
                  </div>

                  {/* Quantity Indicator */}
                  <div className="text-right font-mono text-[10px] text-ink/50 mt-1 uppercase">
                    Yield: {product.pcsPerKg} bags per kg
                  </div>

                </div>
              </div>

            </div>
          ))}
        </div>
        
        {/* Footnote */}
        <p className="text-center font-mono text-xs text-ink/60 mt-12 italic">
          * Piece counts per kilogram are approximate and vary slightly based on paper gsm weight and handle thickness.
        </p>

      </div>
    </section>
  );
}
