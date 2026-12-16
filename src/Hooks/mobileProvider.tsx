import { useCallback, useState, type ReactNode } from "react";
import { MobileContext } from "./mobileContext";

interface MobileProviderProps {
  children: ReactNode;
}

export const MobileProvider = ({ children }: MobileProviderProps) => {
  const [mobileDevice, setMobileDevice] = useState(false);

  const changeMobileDevice = useCallback((mobileDevice: boolean) => {
    setMobileDevice(mobileDevice);
  }, []);

  return (
    <MobileContext.Provider value={{ mobileDevice, changeMobileDevice }}>
      {children}
    </MobileContext.Provider>
  );
};
