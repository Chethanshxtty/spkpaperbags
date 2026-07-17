import { PhoneCall, MessageCircle } from 'lucide-react';

export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-green/5 via-cream to-cream py-16 px-6 border-b border-brown/10 text-center">
      <div className="max-w-xl mx-auto animate-fade-in-up">
        {/* Badge */}
        <span className="inline-flex items-center gap-1.5 bg-green/10 text-green-dark text-[14px] font-bold px-4 py-1.5 rounded-full mb-6 uppercase tracking-wider border border-green/20">
          🌿 100% Eco-Friendly & Legal
        </span>

        {/* Headline */}
        <h2 className="text-[32px] sm:text-[36px] font-extrabold text-brown-dark tracking-tight leading-tight mb-4">
          Premium Paper Bags for Shops & Businesses
        </h2>

        {/* Sub-headline */}
        <p className="text-[18px] text-ink/80 leading-relaxed mb-8 max-w-md mx-auto">
          High-strength, durable paper packaging made locally in Basavapatna. Perfect for groceries, retail, and food takeaway.
        </p>
        
        {/* CTAs */}
        <div className="flex flex-col gap-4 w-full">
          <a
            href="tel:+919008330492"
            className="flex items-center justify-center gap-2 bg-red text-white font-bold text-[19px] h-[56px] w-full rounded-2xl shadow-md hover:bg-[#a32b20] hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 hover:scale-[1.01]"
          >
            <PhoneCall className="w-5 h-5" />
            Call Now
          </a>
          <a
            href="https://wa.me/919008330492"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-green text-white font-bold text-[19px] h-[56px] w-full rounded-2xl shadow-md hover:bg-green-dark hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 hover:scale-[1.01]"
          >
            <MessageCircle className="w-5 h-5" />
            WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  );
}
