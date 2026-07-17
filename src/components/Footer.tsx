import { MapPin, Phone, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#1f1610] text-white py-16 px-6 text-center border-t border-brown/20">
      <div className="max-w-xl mx-auto">
        <h3 className="text-[28px] font-extrabold mb-3 tracking-tight">
          SPK Paper Bags
        </h3>
        
        {/* Full Address with MapPin Icon */}
        <div className="flex items-center justify-center gap-2 text-[18px] text-white/80 leading-relaxed mb-8 font-semibold">
          <MapPin className="w-5 h-5 text-green shrink-0 mt-0.5" />
          <span>
            Basavapatna, Hassan District,<br />
            Karnataka, PIN 573113
          </span>
        </div>
        
        {/* Contact Buttons */}
        <div className="flex flex-col gap-4 w-full">
          <a
            href="tel:+919008330492"
            className="flex items-center justify-center gap-2 bg-red text-white font-bold text-[19px] h-[56px] w-full rounded-2xl shadow-md hover:bg-[#a32b20] transition-all hover:scale-[1.01] hover:shadow-lg duration-300 transform hover:-translate-y-0.5"
          >
            <Phone className="w-5 h-5" />
            Call Shop: 9008330492
          </a>
          <a
            href="https://wa.me/919008330492"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-green text-white font-bold text-[19px] h-[56px] w-full rounded-2xl shadow-md hover:bg-green-dark transition-all hover:scale-[1.01] hover:shadow-lg duration-300 transform hover:-translate-y-0.5"
          >
            <MessageCircle className="w-5 h-5" />
            WhatsApp Chat
          </a>
        </div>
        
        {/* Bottom Small Text */}
        <p className="text-[14px] text-white/40 mt-10 tracking-widest uppercase font-bold">
          © {new Date().getFullYear()} SPK PAPER BAGS. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
}
