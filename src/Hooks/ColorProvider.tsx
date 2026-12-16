import { useCallback, useState, type ReactNode } from "react";
import { ColorContext } from "./ColorContext";

interface ColorProviderProps {
  children: ReactNode;
}

export const ColorProvider = ({ children }: ColorProviderProps) => {
  const [color, setColor] = useState("black"); // Initial color value

  const changeColor = useCallback((newColor: string) => {
    setColor(newColor);
  }, []);

  return (
    <ColorContext.Provider value={{ color, changeColor }}>
      {children}
    </ColorContext.Provider>
  );
};
