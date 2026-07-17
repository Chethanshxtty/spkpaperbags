import Header from './components/Header';
import Hero from './components/Hero';
import Products from './components/Products';
import WhyPaper from './components/WhyPaper';
import BulkOrders from './components/BulkOrders';
import Footer from './components/Footer';
import MobileBar from './components/MobileBar';

export default function App() {
  return (
    <div className="min-h-screen bg-cream text-black flex flex-col font-sans select-text pb-16 min-[700px]:pb-0">
      {/* 1. Simple header: shop name + location */}
      <Header />

      <main className="flex-grow">
        {/* 3. Hero section */}
        <Hero />

        {/* 4. Products grid section */}
        <Products />

        {/* 5. Why Paper benefits section */}
        <WhyPaper />

        {/* 6. Bulk orders details section */}
        <BulkOrders />
      </main>

      {/* 7. Contact section (Footer) */}
      <Footer />

      {/* 8. Fixed bottom bar (mobile) */}
      <MobileBar />
    </div>
  );
}
