import { motion } from 'motion/react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import BulkOrders from './components/BulkOrders';
import WhyPaper from './components/WhyPaper';
import Footer from './components/Footer';

export default function App() {
  // Configured scroll reveal props: opacity 0->1, y 16px->0, duration 0.5s, trigger once
  const scrollRevealProps = {
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.12 },
    transition: { duration: 0.5, ease: 'easeOut' },
  } as const;

  return (
    <div className="min-h-screen bg-kraft-light text-ink flex flex-col font-sans select-text selection:bg-ink selection:text-cream">
      {/* Sticky Header */}
      <Header />

      <main className="flex-grow">
        {/* Hero Section */}
        <motion.div {...scrollRevealProps}>
          <Hero />
        </motion.div>

        {/* About Strip Section */}
        <motion.div {...scrollRevealProps}>
          <About />
        </motion.div>

        {/* Products Grid Section */}
        <motion.div {...scrollRevealProps}>
          <Products />
        </motion.div>

        {/* Bulk Orders Details Section */}
        <motion.div {...scrollRevealProps}>
          <BulkOrders />
        </motion.div>

        {/* Why Paper Benefits Section */}
        <motion.div {...scrollRevealProps}>
          <WhyPaper />
        </motion.div>
      </main>

      {/* Footer & Contact Section */}
      <motion.div {...scrollRevealProps}>
        <Footer />
      </motion.div>
    </div>
  );
}
