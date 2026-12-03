import { useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { AccountPage } from './components/AccountPage';
import { AnnouncementBar } from './components/AnnouncementBar';
import { AuthModal } from './components/AuthModal';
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
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import {
  RouterProvider,
  useRouter,
  type RouteMatch,
} from './context/RouterContext';
import { findProductByHandle, STORE_PRODUCTS } from './data/products';

const FLAGSHIP_PRODUCT = STORE_PRODUCTS[0];

function getDocumentTitle(route: RouteMatch): string {
  switch (route.page) {
    case 'home':
      return 'PAWORA™ — Vet-Approved Pet Enrichment Toys & Calming Gear';
    case 'collections':
      return `Shop ${route.category === 'all' ? 'All Enrichment' : route.category} | PAWORA™`;
    case 'product': {
      const matched = findProductByHandle(route.handle);
      return matched ? matched.seo.title : 'Product Not Found | PAWORA™';
    }
    case 'account':
      return 'Member Account | PAWORA™';
    case 'science':
      return 'Vet Science & Non-Toxic Materials | PAWORA™';
    case 'contact':
      return 'Contact & Order Tracker | PAWORA™';
    case 'shipping-policy':
      return 'Tracked Shipping Policy | PAWORA™';
    case 'returns-policy':
      return '30-Day Happy Tail Guarantee | PAWORA™';
    case 'not-found':
      return 'Page Not Found | PAWORA™';
  }
}

function getVercelRoutePattern(route: RouteMatch): string {
  switch (route.page) {
    case 'home':
      return '/';
    case 'collections':
      return '/collections/[category]';
    case 'product':
      return '/products/[handle]';
    case 'account':
      return '/account';
    case 'science':
      return '/pages/science';
    case 'contact':
      return '/pages/contact';
    case 'shipping-policy':
      return '/policies/shipping';
    case 'returns-policy':
      return '/policies/returns';
    case 'not-found':
      return '/404';
  }
}

function StorefrontRoutes() {
  const { route, pathname } = useRouter();
  const vercelRoute = getVercelRoutePattern(route);

  useEffect(() => {
    document.title = getDocumentTitle(route);
  }, [route]);

  if (!FLAGSHIP_PRODUCT) {
    throw new Error('STORE_PRODUCTS must include at least one product.');
  }

  const renderPage = () => {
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
        return (
          <ProductDetailPage
            key={matched.id}
            product={matched}
            showRelated
            headingLevel="h1"
          />
        );
      }
      case 'account':
        return <AccountPage />;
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
  };

  return (
    <>
      {renderPage()}
      <SpeedInsights route={vercelRoute} />
      <Analytics route={vercelRoute} path={pathname} />
    </>
  );
}

export function App() {
  return (
    <RouterProvider>
      <AuthProvider>
        <CartProvider>
          <div className="flex min-h-screen w-full max-w-full flex-col overflow-x-clip bg-white text-[#1C241D]">
            <AnnouncementBar />
            <Header />

            <main className="flex-1">
              <StorefrontRoutes />
            </main>

            <Footer />
            <CartDrawer />
            <AuthModal />
          </div>
        </CartProvider>
      </AuthProvider>
    </RouterProvider>
  );
}

export default App;
