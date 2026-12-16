import { createContext } from "react";

interface ModalProps {
  modalOpen: boolean;
  modalHandler: (modalOpen: boolean) => void;
}

export const ModalContext = createContext<ModalProps>({
  modalOpen: false,
  modalHandler: () => {},
});
