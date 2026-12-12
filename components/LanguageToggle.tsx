'use client';

import { useEffect, useRef, useState } from 'react';
import useLangStore from '@/store/useLangStore';

const languages = [
  { code: 'ru' as const, label: 'RU', ariaLabel: 'Русский' },
  { code: 'en' as const, label: 'EN', ariaLabel: 'English' },
  { code: 'ro' as const, label: 'RO', ariaLabel: 'Română' },
];

const LanguageToggle = () => {
  const language = useLangStore((state) => state.language);
  const setLanguage = useLangStore((state) => state.setLanguage);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const current = languages.find((lang) => lang.code === language) ?? languages[1];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={dropdownRef} className='relative'>
      <button
        type='button'
        aria-label={current.ariaLabel}
        onClick={() => setIsOpen((prev) => !prev)}
        className='px-3 py-1 rounded text-sm transition-colors cursor-pointer text-white flex items-center gap-2'
      >
        {current.label}
        <span className={`transition-transform text-xl ${isOpen ? 'rotate-180' : ''}`}>▾</span>
      </button>

      {isOpen && (
        <div className='absolute right-2 mt-2 rounded bg-darkBlue shadow-xl z-50 overflow-hidden'>
          {languages.map(({ code, label, ariaLabel }) => (
            <button
              key={code}
              type='button'
              aria-label={ariaLabel}
              onClick={() => {
                setLanguage(code);
                setIsOpen(false);
              }}
              className={`block w-full text-left px-3 py-2 text-sm transition-colors cursor-pointer ${
                language === code
                  ? 'bg-lightBlue text-white'
                  : 'text-gray-300 hover:bg-lightBlue hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageToggle;