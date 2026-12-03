import { AnnouncementBar } from './components/AnnouncementBar';
import { CartDrawer } from './components/CartDrawer';
import { CollectionPage } from './components/CollectionPage';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import {
  ContactPage,
  NotFoundPage,
  PolicyPage,
  SciencePage,
} from './components/InfoPages';
import { ProductDetailPage } from './components/ProductDetailPage';
import { CartProvider } from './context/CartContext';
import { RouterProvider, useRouter } from './context/RouterContext';
import { findProductByHandle, STORE_PRODUCTS } from './data/products';

const FLAGSHIP_PRODUCT = STORE_PRODUCTS[0];

function StorefrontRoutes() {
  const { route } = useRouter();

  if (!FLAGSHIP_PRODUCT) {
    throw new Error('STORE_PRODUCTS must include at least one product.');
  }

  switch (route.page) {
    case 'home':
      return <HomePage flagshipProduct={FLAGSHIP_PRODUCT} />;
    case 'collections':
      return <CollectionPage category={route.category} />;
    case 'product': {
      const matched = findProductByHandle(route.handle);
      if (!matched) {
        return <NotFoundPage path={`/products/${route.handle}`} />;
      }
      return <ProductDetailPage product={matched} showRelated />;
    }
    case 'science':
      return <SciencePage />;
    case 'contact':
      return <ContactPage />;
    case 'shipping-policy':
      return <PolicyPage kind="shipping" />;
    case 'returns-policy':
      return <PolicyPage kind="returns" />;
    case 'not-found':
      return <NotFoundPage path={route.path} />;
  }
}

export function App() {
  return (
    <RouterProvider>
      <CartProvider>
        <div className="flex min-h-screen flex-col bg-white text-[#1C241D]">
          <AnnouncementBar />
          <Header />

          <main className="flex-1">
            <StorefrontRoutes />
          </main>

          <Footer />
          <CartDrawer />
        </div>
      </CartProvider>
    </RouterProvider>
  );
}

export default App;
