import React, { createContext, useContext, useState, ReactNode, useCallback, useRef, useEffect } from 'react';

interface ModalContextType {
  showModal: (content: ReactNode) => void;
  hideModal: () => void;
}

const ModalContext = createContext<ModalContextType | null>(null);

export function ModalProvider({ children }: { children: ReactNode }) {
  const [modalContent, setModalContent] = useState<ReactNode | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const showModal = useCallback((content: ReactNode) => {
    setModalContent(content);
    document.body.style.overflow = 'hidden';
  }, []);

  const hideModal = useCallback(() => {
    setModalContent(null);
    document.body.style.overflow = '';
  }, []);

  const handleBackdropClick = useCallback((e: React.MouseEvent) => {
    if (e.target === modalRef.current) {
      hideModal();
    }
  }, [hideModal]);

  useEffect(() => {
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <ModalContext.Provider value={{ showModal, hideModal }}>
      {children}
      {modalContent && (
        <div 
          ref={modalRef}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center px-4 z-50 overflow-hidden"
          onClick={handleBackdropClick}
        >
          <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto">
            {modalContent}
          </div>
        </div>
      )}
    </ModalContext.Provider>
  );
}

export const useModal = () => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error('useModal must be used within a ModalProvider');
  }
  return context;
};