import { useCallback, useState, type ReactNode } from "react";
import { ModalContext } from "./ModalContext";

interface ModalProviderProps {
  children: ReactNode;
}

export const ModalProvider = ({ children }: ModalProviderProps) => {
  const [modalOpen, setModalOpen] = useState(false);

  const modalHandler = useCallback((modalOpen: boolean) => {
    setModalOpen(modalOpen);
  }, []);

  return (
    <ModalContext.Provider value={{ modalOpen, modalHandler }}>
      {children}
    </ModalContext.Provider>
  );
};
