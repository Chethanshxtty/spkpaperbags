import { Phone, MessageSquare, AlertCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="bg-moss-dark text-cream py-16 px-4 border-t-4 border-ink paper-texture">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
        
        {/* Left Side: Contact Information & Actions */}
        <div className="text-left flex flex-col items-start justify-between">
          <div>
            <h3 className="font-serif font-bold text-3xl text-cream mb-4">
              Visit or Call the Shop
            </h3>
            <p className="font-sans text-base text-cream/80 max-w-md leading-relaxed mb-6">
              We welcome direct walk-ins and phone queries. If you have custom dimension requests, need printing samples, or want to discuss local delivery, get in touch with our team.
            </p>
            
            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              {/* Call Link Placeholder */}
              <a
                href="tel:#"
                onClick={(e) => e.preventDefault()}
                className="inline-flex items-center justify-center gap-2 bg-cream hover:bg-[#e9dcbd] text-ink font-serif font-bold text-sm py-2.5 px-4 rounded border-2 border-ink shadow-[3px_3px_0px_0px_#2b2118] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all duration-150"
              >
                <Phone className="w-4 h-4 text-moss" />
                Call: +91 00000 00000 (Demo)
              </a>

              {/* WhatsApp Link Placeholder */}
              <a
                href="https://wa.me/#"
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.preventDefault()}
                className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-ink font-serif font-bold text-sm py-2.5 px-4 rounded border-2 border-ink shadow-[3px_3px_0px_0px_#2b2118] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all duration-150"
              >
                <MessageSquare className="w-4 h-4" />
                WhatsApp: Chat (Demo)
              </a>
            </div>
          </div>

          {/* Demo Site Notification Box */}
          <div className="border-2 border-dashed border-[#dfb482]/40 rounded p-4 bg-ink/30 flex items-start gap-3 max-w-md">
            <AlertCircle className="w-5 h-5 text-[#dfb482] flex-shrink-0 mt-0.5" />
            <span className="font-sans text-xs text-cream/70 leading-relaxed">
              <strong>Demo Site:</strong> Replace the phone number, WhatsApp link, and customize the product details before publishing this site online.
            </span>
          </div>
        </div>

        {/* Right Side: Address & Map Details */}
        <div className="text-left flex flex-col justify-between items-start md:items-end">
          
          <div className="flex flex-col gap-4">
            
            {/* Rotated SPK Stamp Icon + Name */}
            <div className="flex items-center gap-2 md:justify-end">
              <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full border border-dashed border-stamp-red text-stamp-red font-serif font-bold text-xs -rotate-12 bg-cream">
                SPK
              </div>
              <span className="font-serif font-bold text-lg text-cream">
                SPK Paper Bags
              </span>
            </div>

            {/* Address Block */}
            <div className="font-sans text-sm text-cream/80 leading-relaxed md:text-right">
              <p className="font-semibold text-cream">Near Main Road Junction</p>
              <p>Basavapatna, Hassan District</p>
              <p>Karnataka, PIN 573113</p>
            </div>

            {/* Timings */}
            <div className="font-mono text-xs text-cream/60 border-t border-cream/10 pt-4 md:text-right uppercase">
              Open: Mon–Sat · Timings to be added
            </div>

          </div>

        </div>

      </div>

      {/* Bottom bar */}
      <div className="border-t border-cream/10 pt-8 mt-8">
        <p className="font-mono text-[10px] text-center text-cream/50 tracking-wider">
          SPK PAPER BAGS · BASAVAPATNA · HASSAN DIST. — PRICES INDICATIVE & SUBJECT TO CHANGE.
        </p>
      </div>

    </footer>
  );
}
