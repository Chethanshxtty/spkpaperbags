import { PhoneCall } from 'lucide-react';

export default function BulkOrders() {
  return (
    <section className="bg-cream py-16 px-6 border-b border-brown/10">
      <div className="max-w-xl mx-auto bg-gradient-to-br from-brown-dark to-[#422a14] text-white p-8 sm:p-10 rounded-3xl shadow-lg relative overflow-hidden">
        {/* Glow decoration */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-white/5 rounded-full blur-2xl"></div>
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-green/10 rounded-full blur-2xl"></div>

        <div className="relative z-10 text-center">
          <h3 className="text-[28px] sm:text-[32px] font-extrabold mb-4 tracking-tight leading-tight">
            Order in Bulk (Wholesale)
          </h3>
          
          <p className="text-[17px] text-white/90 leading-relaxed mb-8 font-medium">
            We manufacture and sell paper bags by the kilogram. The minimum order is 5 kg. 
            Contact us today to discuss sizes, custom branding, and wholesale pricing.
          </p>
          
          <a
            href="tel:+919008330492"
            className="flex items-center justify-center gap-2 bg-red text-white font-bold text-[19px] h-[56px] w-full rounded-2xl shadow-md hover:bg-[#a32b20] hover:scale-[1.01] hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <PhoneCall className="w-5 h-5 animate-bounce" />
            Call to Order: 9008330492
          </a>
        </div>
      </div>
    </section>
  );
}
