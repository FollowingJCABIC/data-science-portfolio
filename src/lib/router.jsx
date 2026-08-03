import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const LocationContext = createContext(null);
const ParamsContext = createContext({});
const OutletContext = createContext(null);

function readBrowserLocation() {
  return {
    pathname: window.location.pathname || "/",
    search: window.location.search || "",
    hash: window.location.hash || "",
  };
}

function sameOriginPath(to) {
  const url = new URL(to, window.location.origin);
  if (url.origin !== window.location.origin) return null;
  return `${url.pathname}${url.search}${url.hash}`;
}

export function BrowserRouter({ children }) {
  const [location, setLocation] = useState(() => readBrowserLocation());

  useEffect(() => {
    function onPopState() {
      setLocation(readBrowserLocation());
    }

    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = useCallback((to, { replace = false } = {}) => {
    const nextPath = sameOriginPath(to);
    if (!nextPath) {
      window.location.assign(to);
      return;
    }

    const currentPath = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (nextPath !== currentPath) {
      window.history[replace ? "replaceState" : "pushState"](null, "", nextPath);
    }
    setLocation(readBrowserLocation());
  }, []);

  const value = useMemo(() => ({ ...location, navigate }), [location, navigate]);

  return (
    <LocationContext.Provider value={value}>
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  const location = useContext(LocationContext);
  if (!location) throw new Error("useLocation must be used inside BrowserRouter.");
  return location;
}

export function useParams() {
  return useContext(ParamsContext);
}

export function RouteParamsProvider({ params, children }) {
  const value = useMemo(() => params || {}, [params]);
  return <ParamsContext.Provider value={value}>{children}</ParamsContext.Provider>;
}

export function OutletProvider({ outlet, children }) {
  return <OutletContext.Provider value={outlet}>{children}</OutletContext.Provider>;
}

export function Outlet() {
  return useContext(OutletContext);
}

export function Navigate({ to, replace = false }) {
  const location = useLocation();

  useEffect(() => {
    location.navigate(to, { replace });
  }, [location, replace, to]);

  return null;
}

export function Link({
  to,
  replace = false,
  onClick,
  target,
  rel,
  children,
  ...props
}) {
  const location = useLocation();
  const href = typeof to === "string" ? to : "/";

  function handleClick(event) {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.altKey ||
      event.ctrlKey ||
      event.shiftKey ||
      target
    ) {
      return;
    }

    const nextPath = sameOriginPath(href);
    if (!nextPath) return;

    event.preventDefault();
    location.navigate(href, { replace });
  }

  return (
    <a href={href} onClick={handleClick} target={target} rel={rel} {...props}>
      {children}
    </a>
  );
}

export function NavLink({ to, end = false, className = "", children, ...props }) {
  const location = useLocation();
  const href = typeof to === "string" ? to : "/";
  const targetPath = new URL(href, window.location.origin).pathname;
  const active = end
    ? location.pathname === targetPath
    : location.pathname === targetPath || location.pathname.startsWith(`${targetPath}/`);
  const resolvedClassName =
    typeof className === "function"
      ? className({ isActive: active })
      : [className, active ? "active" : ""].filter(Boolean).join(" ");

  return (
    <Link
      to={href}
      className={resolvedClassName || undefined}
      aria-current={active ? "page" : undefined}
      {...props}
    >
      {children}
    </Link>
  );
}
