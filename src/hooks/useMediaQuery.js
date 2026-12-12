import {useCallback , useSyncExternalStore} from "react";

export function useMediaQuery(query) {
   const subscribe = useCallback((callback) => {
    const mediaQueryList = window.matchMedia(query);
    mediaQueryList.addEventListener("change", callback);
    return () => mediaQueryList.removeEventListener("change", callback);
  }, [query]);

  return useSyncExternalStore(
    subscribe,
     () => window.matchMedia(query).matches,
      () => false 
    
  );
}