'use client';

import { useState } from 'react';
import Image from 'next/image';
import useTranslations from '@/hooks/useTranslations';

interface PortfolioItem {
  id: number;
  title: string;
  titleClass: string;
  subtitle: string;
  subtitleClass: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  backgroundImage: string;
  backgroundPosition?: string;
  openImages: string[];
  titleSidebar: string;
  subTitleSidebar: string;
  descriptionSidebar: string;
  functionalitySidebar: string[];
  technologies: string[];
  spanClass: string;
  imageClass: string;
  linkAppleStore?: string;
}

const Portfolio = () => {
  const { t, ta } = useTranslations();
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const portfolioItems: PortfolioItem[] = [
    {
      id: 1,
      title: t('title'),
      titleClass: 'top-45 left-74',
      subtitle: t('subtitle'),
      subtitleClass: 'top-52 left-74',
      image: '/images/guide.png',
      imageWidth: 273,
      imageHeight: 400,
      backgroundImage: '/images/guideBg.webp',
      backgroundPosition: 'right center',
      openImages: ['/images/openSidebar/guide.png', '/images/openSidebar/guide2.png', '/images/openSidebar/guide3.png'],
      titleSidebar: t('titleSidebar'),
      subTitleSidebar: t('subTitleSidebar'),
      descriptionSidebar: t('descriptionSidebar'),
      functionalitySidebar: ta('functionalitySidebar'),
      technologies: ['React Native', 'TypeScript', 'Redux Toolkit', 'NestJS', 'REST API', 'PostgreSQL', 'AWS', 'Firebase', 'Stripe'],
      spanClass: 'col-span-2 row-span-2',
      imageClass: 'absolute left-4 top-10 h-70 md:h-100',
    },
    {
      id: 2,
      title: t('title_2'),
      titleClass: 'top-23 left-14',
      subtitle: t('subtitle_2'),
      subtitleClass: 'top-30 left-14',
      image: '/images/memory.png',
      imageWidth: 160,
      imageHeight: 341,
      backgroundImage: '/images/memoryLink.jpg',
      openImages: ['/images/openSidebar/memoryLink.jpg', '/images/openSidebar/memoryLink2.jpg', '/images/openSidebar/memoryLink3.jpg'],
      titleSidebar: t('titleSidebar_2'),
      subTitleSidebar: t('subTitleSidebar_2'),
      descriptionSidebar: t('descriptionSidebar_2'),
      functionalitySidebar: ta('functionalitySidebar_2'),
      technologies: ['React Native', 'Zustand', 'TypeScript', 'DigitalOcean Spaces', 'NativeWind'],
      spanClass: 'col-span-2 min-h-[341px]',
      imageClass: 'absolute right-12 top-0',
    },
    {
      id: 3,
      title: t('title_3'),
      titleClass: 'top-4 left-14',
      subtitle: t('subtitle_3'),
      subtitleClass: 'top-9 left-14',
      image: '/images/ringMate.png',
      imageWidth: 140,
      imageHeight: 208,
      backgroundImage: '/images/datingBg.jpeg',
      backgroundPosition: '95% 40%',
      openImages: ['/images/openSidebar/ringMate.png', '/images/openSidebar/ringMate_2.png', '/images/openSidebar/ringMate_3.png'],
      titleSidebar: t('titleSidebar_3'),
      subTitleSidebar: t('subTitleSidebar_3'),
      descriptionSidebar: t('descriptionSidebar_3'),
      functionalitySidebar: ta('functionalitySidebar_3'),
      technologies: ['React Native', 'TypeScript', 'Zustand', 'NativeWind', 'Expo Router', 'Firebase'],
      spanClass: 'col-span-2 sm:col-span-1 px-16 pt-16',
      imageClass: 'absolute left-22 bottom-0 h-52',
    },
    {
      id: 4,
      title: t('title_4'),
      titleClass: 'top-4 left-14',
      subtitle: t('subtitle_4'),
      subtitleClass: 'top-9 left-14',
      image: '/images/Finances.png',
      imageWidth: 211,
      imageHeight: 240,
      backgroundImage: '/images/financesBg.jpg',
      openImages: ['/images/openSidebar/finances.jpg', '/images/openSidebar/finances2.jpg', '/images/openSidebar/finances3.jpg'],
      titleSidebar: t('titleSidebar_4'),
      subTitleSidebar: t('subTitleSidebar_4'),
      descriptionSidebar: t('descriptionSidebar_4'),
      functionalitySidebar: ta('functionalitySidebar_4'),
      technologies: ['React Native', 'TypeScript', 'Zustand', 'NativeWind', 'Expo Router', 'Firebase'],
      spanClass: 'col-span-2 sm:col-span-1 px-8 pt-8',
      imageClass: 'absolute left-12 bottom-0 h-60',
    },
    {
      id: 5,
      title: t('title_5'),
      titleClass: 'top-4 left-14',
      subtitle: t('subtitle_5'),
      subtitleClass: 'top-9 left-14',
      image: '/images/mapView.png',
      imageWidth: 141,
      imageHeight: 200,
      backgroundImage: '/images/mapViewBg.jpg',
      openImages: ['/images/openSidebar/mapView.webp', '/images/openSidebar/mapView2.webp', '/images/openSidebar/mapView3.webp'],
      titleSidebar: t('titleSidebar_5'),
      subTitleSidebar: t('subTitleSidebar_5'),
      descriptionSidebar: t('descriptionSidebar_5'),
      functionalitySidebar: ta('functionalitySidebar_5'),
      technologies: ['React Native', 'TypeScript', 'Zustand', 'NativeWind', 'Expo Router'],
      spanClass: 'col-span-2 sm:col-span-1 pt-14',
      imageClass: 'absolute left-20 bottom-4 h-50',
      linkAppleStore: 'https://apps.apple.com/us/app/mapview/id6749282825',
    },
    {
      id: 6,
      title: t('title_6'),
      titleClass: 'top-2 left-14',
      subtitle: t('subtitle_6'),
      subtitleClass: 'top-9 left-14',
      image: '/images/cineVerseCol.png',
      imageWidth: 106,
      imageHeight: 240,
      backgroundImage: '/images/cineVerseBg.webp',
      openImages: ['/images/openSidebar/cineVerse.webp', '/images/openSidebar/cineVerse2.webp', '/images/openSidebar/cineVerse3.webp'],
      titleSidebar: t('titleSidebar_6'),
      subTitleSidebar: t('subTitleSidebar_6'),
      descriptionSidebar: t('descriptionSidebar_6'),
      functionalitySidebar: ta('functionalitySidebar_6'),
      technologies: ['React Native', 'TypeScript', 'Zustand', 'NativeWind', 'Expo Router'],
      spanClass: 'col-span-2 sm:col-span-1 pt-14 pb-4',
      imageClass: 'absolute left-24 bottom-3 h-60',
      linkAppleStore: 'https://apps.apple.com/us/app/cineverse-movie-library/id6751113974',
    },
    {
      id: 7,
      title: t('title_7'),
      titleClass: 'top-6 md:top-16 left-5',
      subtitle: t('subtitle_7'),
      subtitleClass: 'top-14 md:top-24 left-5',
      image: '/images/lineCamPhone.png',
      imageWidth: 416,
      imageHeight: 400,
      backgroundImage: '/images/linecam.jpg',
      backgroundPosition: '-495px center',
      openImages: ['/images/openSidebar/lineCam.png', '/images/openSidebar/lineCam2.png', '/images/openSidebar/lineCam3.png'],
      titleSidebar: t('titleSidebar_7'),
      subTitleSidebar: t('subTitleSidebar_7'),
      descriptionSidebar: t('descriptionSidebar_7'),
      functionalitySidebar: ta('functionalitySidebar_7'),
      technologies: ['React Native', 'TypeScript', 'Zustand', 'NativeWind', 'Expo Router'],
      spanClass: 'col-span-2 row-span-2 pt-14',
      imageClass: 'absolute left-5 md:left-10 bottom-5 md:bottom-14 h-60 md:h-100',
      linkAppleStore: 'https://www.softportal.com/software-13783-linecam.html',
    },
    {
      id: 8,
      title: t('title_8'),
      titleClass: 'top-15 right-14',
      subtitle: t('subtitle_8'),
      subtitleClass: 'top-22 right-14',
      image: '/images/Timer.png',
      imageWidth: 192,
      imageHeight: 240,
      backgroundImage: '/images/fitnessBg.jpg',
      openImages: ['/images/openSidebar/fitFlow.webp', '/images/openSidebar/fitFlow2.webp', '/images/openSidebar/fitFlow3.webp'],
      titleSidebar: t('titleSidebar_8'),
      subTitleSidebar: t('subTitleSidebar_8'),
      descriptionSidebar: t('descriptionSidebar_8'),
      functionalitySidebar: ta('functionalitySidebar_8'),
      technologies: ['React Native', 'TypeScript', 'Zustand', 'NativeWind', 'Expo Router'],
      spanClass: 'col-span-2 pt-14',
      imageClass: 'absolute left-10 top-14 h-60',
      linkAppleStore: 'https://apps.apple.com/us/app/fitflow-fitness-tracker/id6749586054',
    },
  ];

  return (
    <>
      <div className='w-full bg-[#102940] p-2'>
        <div className='grid grid-cols-2 lg:grid-cols-4 gap-2 max-w-7xl mx-auto'>
          {portfolioItems.map((item) => (
            <div
              key={item.id}
              className={`relative flex flex-col justify-center items-center bg-[#173855] shadow-md hover:shadow-lg transition-shadow cursor-pointer min-h-90 ${item.spanClass}`}
              onClick={() => setSelectedItem(item)}
              style={{
                backgroundImage: `url(${item.backgroundImage})`,
                backgroundColor: 'rgba(69,96,119,1)',
                backgroundBlendMode: 'soft-light',
                backgroundPosition: item.backgroundPosition || 'center',
              }}
            >
              <h3 className={`absolute mb-2 ${item.titleClass}`}>{item.title}</h3>
              <p className={`absolute ${item.subtitleClass}`}>{item.subtitle}</p>
              {item.image && (
                <Image
                  src={item.image}
                  alt={item.title}
                  width={item.imageWidth}
                  height={item.imageHeight}
                  className={`object-cover ${item.imageClass}`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {selectedItem && (
        <>
          <div
            className='fixed inset-0 bg-[black]/50 z-40 transition-opacity animate-fade-in'
            onClick={() => setSelectedItem(null)}
          />
          <div className='fixed top-0 right-0 w-full md:w-128 h-full bg-[#173855] z-50 shadow-2xl transform translate-x-0 transition-transform duration-300 ease-in-out overflow-y-auto animate-slide-in-right'>
            <div className='sticky top-0 border-b border-[#102940] bg-[#173855] p-4 flex justify-between items-center z-10'>
              <h2 className='text-xl font-bold text-white'>{selectedItem.titleSidebar}</h2>
              <button
                onClick={() => setSelectedItem(null)}
                className='text-gray-500 hover:text-gray-700 transition-colors'
                aria-label='Close modal'
              >
                <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
                </svg>
              </button>
            </div>

            <div className='p-6'>
              <div className='flex flex-row gap-2'>
                {selectedItem.openImages?.map((imgSrc, index) => (
                  <Image
                    key={index}
                    src={imgSrc}
                    alt={`${selectedItem.title} - ${index + 1}`}
                    width={300}
                    height={240}
                    className='max-h-76 object-fill rounded-lg mb-4'
                  />
                ))}
              </div>

              <div className='mb-2'>
                <h3 className='font-semibold text-white mb-2'>{selectedItem.subTitleSidebar}</h3>
                <p className='text-white leading-relaxed'>{selectedItem.descriptionSidebar}</p>
              </div>

              <h3 className='mt-8 font-semibold text-white mb-2 tracking-wide'>{t('functionalityTitle')}</h3>
              <ul className='space-y-2'>
                {Array.isArray(selectedItem.functionalitySidebar) &&
                  selectedItem.functionalitySidebar.map((item, i) => (
                    <li key={i} className='flex items-start gap-2'>
                      <span className='w-1.5 h-1.5 bg-white mt-2.5 flex-shrink-0' />
                      <span className='text-white'>{item}</span>
                    </li>
                  ))}
              </ul>

              <div className='flex my-4 mt-8'>
                {selectedItem.linkAppleStore && (
                  <a href={selectedItem.linkAppleStore} target='_blank' rel='noopener noreferrer'>
                    <Image src='/images/appStore.png' alt='Download on App Store' width={160} height={48} />
                  </a>
                )}
              </div>

              <div className='mb-6'>
                <h3 className='mt-8 mb-4 font-semibold text-white tracking-wide'>{t('technologiesTitle')}</h3>
                <div className='flex flex-wrap gap-2'>
                  {selectedItem.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className='px-3 py-1 bg-darkBlue text-white rounded-full text-sm font-medium'
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Portfolio;
