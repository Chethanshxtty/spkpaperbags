interface ProductCardProps {
  name: string;
  size: string;
  usedFor: string;
  imageSrc: string;
}

export default function ProductCard({ name, size, usedFor, imageSrc }: ProductCardProps) {
  return (
    <div className="bg-white border border-brown/10 rounded-2xl overflow-hidden flex flex-col h-full shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-[1.01] group">
      {/* Product Image Wrapper with Hover Zoom */}
      <div className="w-full aspect-[4/3] overflow-hidden bg-brown/5">
        <img
          src={imageSrc}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      
      {/* Product Information */}
      <div className="p-5 flex flex-col flex-grow">
        <h4 className="text-[22px] font-extrabold text-brown-dark leading-snug tracking-tight">
          {name}
        </h4>
        
        <p className="text-[17px] text-ink/75 mt-1 font-semibold">
          Size: <span className="font-bold text-ink">{size}</span>
        </p>
        
        {/* Availability Green Pill */}
        <div className="mt-3 mb-4">
          <span className="inline-flex items-center gap-1 bg-green/10 text-green-dark text-[14px] font-bold px-3.5 py-1.5 rounded-full border border-green/20">
            ✓ Kg & Pieces Available
          </span>
        </div>
        
        {/* Short "Used For" Line */}
        <p className="text-[17px] text-ink/80 mt-auto font-semibold pt-3 border-t border-brown/5">
          <strong className="font-bold text-brown">Used For:</strong> {usedFor}
        </p>
      </div>
    </div>
  );
}
