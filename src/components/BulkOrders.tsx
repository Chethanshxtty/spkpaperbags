import { ArrowUpRight } from 'lucide-react';

export default function BulkOrders() {

  return (
    <section id="bulk" className="bg-ink text-cream py-20 md:py-28 px-4 relative overflow-hidden">
      
      {/* Background Kraft Accent */}
      <div className="absolute right-[-100px] bottom-[-100px] w-[300px] h-[300px] rounded-full bg-kraft/5 blur-3xl pointer-events-none"></div>
      
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Column: Heading & Copy */}
        <div className="md:col-span-7 text-left">
          <span className="font-mono text-xs text-kraft uppercase tracking-wider font-semibold">
            Wholesale & High-Volume Supply
          </span>
          <h3 className="font-serif font-bold text-3xl md:text-4xl lg:text-5xl text-cream mt-2 mb-6">
            Save More with Bulk Orders
          </h3>
          <p className="font-sans text-base text-cream/80 max-w-xl leading-relaxed mb-8">
            For grocery supermarkets, wholesale distribution centers, clothing showrooms, and busy bakeries, we supply kraft bags in large volumes priced strictly by weight. This guarantees the lowest possible cost per unit. We also provide customized screen printing for your shop name, logo, phone number, and address to help market your brand.
          </p>
          
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-[#dfb482] hover:bg-kraft text-ink font-serif font-semibold text-base py-3 px-6 rounded border border-ink shadow-[3px_3px_0px_0px_#f6efdd] hover:shadow-[1.5px_1.5px_0px_0px_#f6efdd] hover:translate-x-[1.5px] hover:translate-y-[1.5px] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-all duration-150"
          >
            Inquire About Bulk Rates
            <ArrowUpRight className="w-5 h-5" />
          </a>
        </div>

        {/* Right Column: Ticket / Invoice Receipt Box */}
        <div className="md:col-span-5 flex justify-center w-full">
          <div className="bg-cream text-ink border-2 border-ink rounded-lg p-6 md:p-8 w-full max-w-sm relative shadow-[6px_6px_0px_0px_#a9835a] paper-texture">
            
            {/* Top jagged line decoration */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-ink flex justify-between overflow-hidden">
              {Array.from({ length: 24 }).map((_, i) => (
                <div key={i} className="w-2.5 h-2.5 bg-cream rotate-45 transform origin-top-left -translate-y-1"></div>
              ))}
            </div>

            {/* Ticket Title */}
            <div className="text-center mt-4 mb-6">
              <span className="font-mono text-xs uppercase tracking-widest font-bold border-b border-ink/20 pb-1">
                BULK RATE SHEET
              </span>
              <p className="font-mono text-[10px] text-ink/50 mt-1">
                SPK PAPER BAGS · BASAVAPATNA
              </p>
            </div>

            {/* Ticket Rows */}
            <div className="flex flex-col gap-5">
              
              {/* Row 1 */}
              <div className="flex flex-col">
                <div className="flex justify-between items-baseline font-mono text-sm font-bold uppercase text-ink/60">
                  <span>Unbranded Bulk Rate</span>
                  <span className="text-ink font-serif font-extrabold text-lg text-moss-dark">₹90 / kg</span>
                </div>
                <span className="font-sans text-xs text-ink/75 mt-0.5">Flat pricing for bags without print.</span>
              </div>
              <hr className="border-t border-dashed border-ink/25" />

              {/* Row 2 */}
              <div className="flex flex-col">
                <div className="flex justify-between items-baseline font-mono text-sm font-bold uppercase text-ink/60">
                  <span>Minimum Bulk Order</span>
                  <span className="text-ink font-serif font-extrabold text-lg">5 kg</span>
                </div>
                <span className="font-sans text-xs text-ink/75 mt-0.5">Applies to standard in-stock inventory sizes.</span>
              </div>
              <hr className="border-t border-dashed border-ink/25" />

              {/* Row 3 */}
              <div className="flex flex-col">
                <div className="flex justify-between items-baseline font-mono text-sm font-bold uppercase text-ink/60">
                  <span>Shop-Name Printing</span>
                  <span className="text-ink font-serif font-extrabold text-lg text-stamp-red">+₹0.60 / pc</span>
                </div>
                <span className="font-sans text-xs text-ink/75 mt-0.5">Surcharge. Minimum 2,000 pieces per print run.</span>
              </div>
              <hr className="border-t border-dashed border-ink/25" />

              {/* Row 4 */}
              <div className="flex flex-col">
                <div className="flex justify-between items-baseline font-mono text-sm font-bold uppercase text-ink/60">
                  <span>Free Local Delivery</span>
                  <span className="text-ink font-serif font-extrabold text-lg">Above 10 kg</span>
                </div>
                <span className="font-sans text-xs text-ink/75 mt-0.5">Free dispatch within Basavapatna & nearby villages.</span>
              </div>

            </div>

            {/* Ticket Footer jagged line decoration */}
            <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-ink flex justify-between overflow-hidden">
              {Array.from({ length: 24 }).map((_, i) => (
                <div key={i} className="w-2.5 h-2.5 bg-cream rotate-45 transform origin-bottom-left translate-y-1"></div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
