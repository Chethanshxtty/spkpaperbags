import { Leaf, Shield, Scale } from 'lucide-react';

export default function WhyPaper() {
  return (
    <section className="py-16 px-6 max-w-4xl mx-auto border-b border-brown/10 animate-fade-in-up">
      <h3 className="text-[28px] font-extrabold text-brown-dark text-center mb-10 tracking-tight">
        Why Use Paper Bags?
      </h3>
      
      {/* Grid: 1 column default (rows), 3 columns from 700px up */}
      <div className="grid grid-cols-1 min-[700px]:grid-cols-3 gap-6">
        
        {/* Card 1 */}
        <div className="bg-white border border-brown/10 rounded-2xl p-6 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-all duration-300 hover:border-green/30 transform hover:-translate-y-0.5 group">
          <div className="flex items-center justify-center bg-green/10 text-green p-4 rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300">
            <Leaf className="w-8 h-8" />
          </div>
          <h4 className="text-[20px] font-extrabold text-brown-dark">Good For Nature</h4>
          <p className="text-[17px] text-ink/75 font-semibold mt-2 leading-relaxed">
            Decomposes naturally in a few days and keeps soil clean.
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white border border-brown/10 rounded-2xl p-6 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-all duration-300 hover:border-green/30 transform hover:-translate-y-0.5 group">
          <div className="flex items-center justify-center bg-green/10 text-green p-4 rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300">
            <Shield className="w-8 h-8" />
          </div>
          <h4 className="text-[20px] font-extrabold text-brown-dark">Strong and Durable</h4>
          <p className="text-[17px] text-ink/75 font-semibold mt-2 leading-relaxed">
            High tensile strength to carry heavy items safely.
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white border border-brown/10 rounded-2xl p-6 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-all duration-300 hover:border-green/30 transform hover:-translate-y-0.5 group">
          <div className="flex items-center justify-center bg-green/10 text-green p-4 rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300">
            <Scale className="w-8 h-8" />
          </div>
          <h4 className="text-[20px] font-extrabold text-brown-dark">100% Legal</h4>
          <p className="text-[17px] text-ink/75 font-semibold mt-2 leading-relaxed">
            Full compliance with government plastic ban rules.
          </p>
        </div>

      </div>
    </section>
  );
}
