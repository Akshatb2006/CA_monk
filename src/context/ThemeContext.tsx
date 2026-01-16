import { createContext, useContext, type ReactNode } from "react";

interface ThemeContextType {
    theme: "light";
}

const ThemeContext = createContext<ThemeContextType>({ theme: "light" });

export const ThemeProvider = ({ children }: { children: ReactNode }) => (
    <ThemeContext.Provider value={{ theme: "light" }}>
        {children}
    </ThemeContext.Provider>
);

export const useTheme = () => useContext(ThemeContext);
