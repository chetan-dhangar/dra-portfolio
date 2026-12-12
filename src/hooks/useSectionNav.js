import { useCallback, useEffect } from "react";
import { useLocation, useNavigate } from "react-router";
import { useLenis } from "./context";

export function useSectionNav() {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const { scrollTo } = useLenis();

  useEffect(() => {
    if (pathname !== "/" || !hash) return;

    const frame = requestAnimationFrame(() => scrollTo(hash));
    return () => cancelAnimationFrame(frame);
  }, [hash, pathname, scrollTo]);

  return useCallback(
    (id) => {
      if (pathname !== "/") {
        navigate(id === "home" ? "/#home" : `/#${id}`);
      } else {
        navigate(id === "home" ? "/" : `/#${id}`);
        if (id === "home") scrollTo(0);
      }
    },
    [navigate, pathname, scrollTo],
  );
}
