import ProductCard from './ProductCard';

interface Product {
  name: string;
  size: string;
  usedFor: string;
  imageSrc: string;
}

export default function Products() {
  const productsList: Product[] = [
    {
      name: 'Grocery Bag Small',
      size: '20 × 25 cm',
      usedFor: 'Vegetables, small grocery, and medical shops',
      imageSrc: '/images/grocery-bag-small.jpg',
    },
    {
      name: 'Grocery Bag Medium',
      size: '30 × 35 cm',
      usedFor: 'General store purchases and provision shops',
      imageSrc: '/images/grocery-bag-medium.jpg',
    },
    {
      name: 'Twisted Handle Bag Large',
      size: '40 × 30 × 15 cm',
      usedFor: 'Clothing shops, gifts, and premium retail',
      imageSrc: '/images/twisted-handle-kraft-bag.jpg',
    },
    {
      name: 'Food Takeaway Bag',
      size: '15 × 20 cm',
      usedFor: 'Bakeries, tea stalls, and hot snacks packaging',
      imageSrc: '/images/food-takeaway-bag.jpg',
    },
    {
      name: 'Printed Gift Bag',
      size: '20 × 25 cm',
      usedFor: 'Weddings, festivals, and special return gifts',
      imageSrc: '/images/printed-gift-bag.jpg',
    },
    {
      name: 'Grain & Flour Pouch',
      size: '1 Kg Capacity',
      usedFor: 'Flour mills, grains, pulses, and powders',
      imageSrc: '/images/grain-flour-pouch.jpg',
    },
  ];

  return (
    <section className="py-16 px-6 max-w-4xl mx-auto border-b border-brown/10 animate-fade-in-up">
      <h3 className="text-[28px] font-extrabold text-brown-dark text-center mb-10 tracking-tight">
        Our Paper Bags
      </h3>
      
      {/* Grid: 1 column default, 2 columns from 700px up */}
      <div className="grid grid-cols-1 min-[700px]:grid-cols-2 gap-6">
        {productsList.map((product, index) => (
          <ProductCard key={index} {...product} />
        ))}
      </div>
      
      {/* Footnote */}
      <p className="text-center text-[15px] text-ink/70 mt-8 leading-relaxed max-w-md mx-auto">
        Real photo shown for Twisted Handle Bag only — other photos are demo photos, will be replaced.
      </p>
    </section>
  );
}
