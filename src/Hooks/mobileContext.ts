import { createContext } from "react";

interface MobileContextProps {
  mobileDevice: boolean;
  changeMobileDevice: (mobileDevice: boolean) => void;
}

export const MobileContext = createContext<MobileContextProps>({
  mobileDevice: false,
  changeMobileDevice: () => {},
});
