// app/page.tsx
import { Header } from '@/components/ui/Header';
import { PromoBanner } from '@/components/ui/PromoBanner';
import { OffersSection } from '@/components/ui/OffersSection';
import { NewItemsSection } from '@/components/ui/NewItemsSection';
import { ProductGrid } from '@/components/ui/ProductGrid';
import { DeliverySection } from '@/components/ui/DeliverySection';
import { Footer } from '@/components/ui/Footer';

export default function Home() {
  return (
    <main>
      <Header />
      <PromoBanner />
      <OffersSection />
      <NewItemsSection />
      
      {/* Каталог товаров */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold mb-6">Меню</h2>
        <ProductGrid />
      </section>
      
      <DeliverySection />
      <Footer />
    </main>
  );
}
