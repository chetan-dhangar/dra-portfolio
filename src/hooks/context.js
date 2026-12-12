import { createContext, useContext } from "react";

export const ThemeContext = createContext({
  theme: "light",
  toggle: () => {},
});

export const LenisContext = createContext({
  scrollTo: () => {},
  stop: () => {},
  start: () => {},
});

export const IntroContext = createContext(true);
export const useTheme = () => useContext(ThemeContext);
export const useLenis = () => useContext(LenisContext);
export const useIntro = () => useContext(IntroContext);
