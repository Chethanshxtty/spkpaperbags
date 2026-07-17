import { ShoppingBag, Phone } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur-md border-b border-brown/10 py-4 px-6 shadow-sm transition-all duration-300">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-green text-white p-2 rounded-xl shadow-md hover:rotate-6 transition-transform duration-300">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <div className="text-left">
            <h1 className="text-[20px] sm:text-[22px] font-extrabold text-brown-dark tracking-tight leading-tight">
              SPK Paper Bags
            </h1>
            <p className="text-[12px] sm:text-[13px] text-green font-bold uppercase tracking-wider mt-0.5">
              Eco-Friendly Packaging
            </p>
          </div>
        </div>
        
        {/* Right Side Call Button & Badge */}
        <div className="flex items-center gap-3">
          <span className="hidden md:inline-flex items-center gap-1.5 bg-green/10 text-green text-[13px] font-bold px-3 py-1.5 rounded-full border border-green/20">
            <span className="w-2 h-2 rounded-full bg-green animate-pulse"></span>
            Basavapatna
          </span>

          <a
            href="tel:+919008330492"
            className="flex items-center gap-2 bg-red hover:bg-[#a32b20] text-white text-[14px] sm:text-[15px] font-bold px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 active:scale-95 shrink-0"
          >
            <Phone className="w-4 h-4 animate-pulse" />
            <span className="hidden sm:inline">Call: 9008330492</span>
            <span className="sm:hidden">Call</span>
          </a>
        </div>
      </div>
    </header>
  );
}
