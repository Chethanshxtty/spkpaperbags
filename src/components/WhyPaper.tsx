interface Benefit {
  num: string;
  title: string;
  desc: string;
}

export default function WhyPaper() {
  const benefits: Benefit[] = [
    {
      num: '01',
      title: 'Plastic-Ban Compliance',
      desc: 'Fully legal and approved by Karnataka state authorities, helping you avoid government fines.',
    },
    {
      num: '02',
      title: 'Bag Strength & Durability',
      desc: 'Made with high tensile strength virgin kraft paper to safely carry heavy grocery items or greasy takeaway boxes.',
    },
    {
      num: '03',
      title: '100% Biodegradable & Local',
      desc: 'Decomposes naturally in days, protecting local Hassan District agricultural soils and water bodies.',
    },
  ];

  return (
    <section id="why" className="py-20 md:py-28 px-4 bg-kraft-light paper-texture border-t-2 border-ink">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <span className="font-mono text-xs uppercase tracking-wider text-moss font-semibold">
            Environmental & Business Benefits
          </span>
          <h3 className="font-serif font-bold text-3xl md:text-4xl lg:text-5xl text-ink mt-2">
            Why Switch to Paper Bags?
          </h3>
          <p className="font-sans text-base text-ink/75 max-w-md mx-auto mt-4 leading-relaxed">
            Transitioning away from single-use plastics is a smart business decision and an essential ecological duty.
          </p>
        </div>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-cream border-2 border-ink rounded-lg p-6 relative shadow-[4px_4px_0px_0px_#2b2118] text-left"
            >
              {/* Large Number Watermark */}
              <div className="font-mono font-bold text-5xl text-stamp-red/15 absolute top-4 right-6 select-none">
                {benefit.num}
              </div>

              {/* Card Body */}
              <div className="mt-4">
                <h4 className="font-serif font-bold text-xl text-ink mb-3">
                  {benefit.title}
                </h4>
                <p className="font-sans text-sm text-ink/80 leading-relaxed">
                  {benefit.desc}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
