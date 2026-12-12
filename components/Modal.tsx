'use client';

import { useEffect } from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

const Modal = ({ isOpen, onClose, children }: ModalProps) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className='fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-0 sm:p-4'
      onClick={onClose}
    >
      <div
        className='relative w-full h-full sm:h-auto sm:max-w-lg bg-darkBlue rounded-none sm:rounded-2xl p-6 sm:p-8 shadow-2xl overflow-y-auto'
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type='button'
          aria-label='Close'
          onClick={onClose}
          className='absolute top-4 right-4 text-white/70 hover:text-white text-2xl leading-none cursor-pointer'
        >
          ×
        </button>
        {children}
      </div>
    </div>
  );
};

export default Modal;