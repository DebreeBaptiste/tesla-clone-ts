import { createContext } from "react";

interface ColorContextProps {
  color: string;
  changeColor: (newColor: string) => void;
}

export const ColorContext = createContext<ColorContextProps>({
  color: "black",
  changeColor: () => {},
});
