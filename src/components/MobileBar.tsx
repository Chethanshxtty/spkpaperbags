import { Phone, MessageCircle } from 'lucide-react';

export default function MobileBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-cream/95 backdrop-blur-md border-t border-brown/10 p-3 pb-4 flex gap-3 min-[700px]:hidden shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
      {/* Call Button */}
      <a
        href="tel:+919008330492"
        className="flex-1 flex items-center justify-center gap-2 bg-red text-white font-bold text-[17px] h-[52px] rounded-2xl shadow-md hover:bg-[#a32b20] active:scale-[0.98] transition-all"
      >
        <Phone className="w-4 h-4" />
        Call Now
      </a>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/919008330492"
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex items-center justify-center gap-2 bg-green text-white font-bold text-[17px] h-[52px] rounded-2xl shadow-md hover:bg-green-dark active:scale-[0.98] transition-all"
      >
        <MessageCircle className="w-4 h-4" />
        WhatsApp
      </a>
    </div>
  );
}
