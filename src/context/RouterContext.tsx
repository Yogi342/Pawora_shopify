import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';

export type RouteMatch =
  | { readonly page: 'home' }
  | { readonly page: 'collections'; readonly category: string }
  | { readonly page: 'product'; readonly handle: string }
  | { readonly page: 'account' }
  | { readonly page: 'science' }
  | { readonly page: 'contact' }
  | { readonly page: 'shipping-policy' }
  | { readonly page: 'returns-policy' }
  | { readonly page: 'not-found'; readonly path: string };

interface RouterContextValue {
  readonly pathname: string;
  readonly route: RouteMatch;
  readonly navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

function normalizePath(rawPath: string): string {
  const withoutOrigin = rawPath.replace(/^https?:\/\/[^/]+/i, '');
  const [pathOnly] = withoutOrigin.split('?');
  const [clean] = (pathOnly || '/').split('#');
  if (!clean || clean === '') return '/';
  const trimmed = clean.length > 1 ? clean.replace(/\/+$/, '') : clean;
  return trimmed || '/';
}

export function matchRoute(pathname: string): RouteMatch {
  const clean = normalizePath(pathname);

  if (clean === '/' || clean === '/index.html') {
    return { page: 'home' };
  }

  if (clean === '/collections' || clean === '/collections/all') {
    return { page: 'collections', category: 'all' };
  }

  if (clean.startsWith('/collections/')) {
    const category = decodeURIComponent(clean.slice('/collections/'.length));
    return { page: 'collections', category: category || 'all' };
  }

  if (clean.startsWith('/products/')) {
    const handle = decodeURIComponent(clean.slice('/products/'.length));
    if (handle) {
      return { page: 'product', handle };
    }
  }

  if (clean === '/account' || clean === '/login' || clean === '/signup') {
    return { page: 'account' };
  }

  if (clean === '/pages/science' || clean === '/science') {
    return { page: 'science' };
  }

  if (clean === '/pages/contact' || clean === '/contact') {
    return { page: 'contact' };
  }

  if (clean === '/policies/shipping' || clean === '/shipping') {
    return { page: 'shipping-policy' };
  }

  if (clean === '/policies/returns' || clean === '/returns') {
    return { page: 'returns-policy' };
  }

  return { page: 'not-found', path: clean };
}

export function RouterProvider({ children }: { readonly children: ReactNode }) {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/',
  );

  useEffect(() => {
    const handlePopState = () => {
      setPathname(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to: string) => {
    const [pathPart, hashPart] = to.split('#');
    const targetPath = normalizePath(pathPart || '/');
    const fullTarget = hashPart ? `${targetPath}#${hashPart}` : targetPath;

    if (normalizePath(window.location.pathname) !== targetPath || hashPart) {
      window.history.pushState({}, '', fullTarget);
      setPathname(targetPath);
    }

    if (hashPart) {
      window.setTimeout(() => {
        const el = document.getElementById(hashPart);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const route = useMemo(() => matchRoute(pathname), [pathname]);

  const value: RouterContextValue = useMemo(
    () => ({ pathname, route, navigate }),
    [pathname, route, navigate],
  );

  return (
    <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
  );
}

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
}

interface StoreLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  readonly to: string;
  readonly children: ReactNode;
}

export function StoreLink({
  to,
  onClick,
  children,
  ...rest
}: StoreLinkProps) {
  const { navigate } = useRouter();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
    navigate(to);
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
