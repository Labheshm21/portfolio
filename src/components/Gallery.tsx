import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, Autoplay, Pagination } from 'swiper/modules';
import type { Swiper as SwiperInstance } from 'swiper';
import 'swiper/css';
import 'swiper/css/pagination';

const photos = [
  { src: '/images/red-hat.webp', alt: 'Labhesh and his team holding their hackathon award at Red Hat', caption: 'The team behind the win', context: 'RED HAT / 2026' },
  ...[1, 2, 3, 4].map(index => ({ src: `/images/event-${index}.webp`, alt: `Labhesh Mahajan at a portfolio event, photograph ${index}`, caption: 'Moments from the journey', context: 'BEYOND THE BUILD' })),
];

export default function Gallery() {
  const slider = useRef<SwiperInstance | null>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const toggle = () => { if (playing) slider.current?.autoplay.stop(); else slider.current?.autoplay.start(); };
  return <div id="gallery" className="gallery-block">
    <div className="gallery-heading"><div><p className="eyebrow">THE PEOPLE & THE PROCESS</p><h3>Beyond the Build</h3></div><div className="gallery-controls">
      <span className="mono" aria-live="polite">{String(index + 1).padStart(2, '0')} / 05</span>
      <button className="icon-button" onClick={() => slider.current?.slidePrev()} aria-label="Previous photo"><ChevronLeft size={18} /></button>
      <button className="icon-button" onClick={toggle} aria-label={playing ? 'Pause photo slideshow' : 'Play photo slideshow'}>{playing ? <Pause size={16} /> : <Play size={16} />}</button>
      <button className="icon-button" onClick={() => slider.current?.slideNext()} aria-label="Next photo"><ChevronRight size={18} /></button>
    </div></div>
    <Swiper className="portfolio-gallery" modules={[A11y, Autoplay, Pagination]} onSwiper={instance => { slider.current = instance; }} onSlideChange={instance => setIndex(instance.realIndex)} onAutoplayStart={() => setPlaying(true)} onAutoplayStop={() => setPlaying(false)} onAfterInit={instance => instance.autoplay.stop()} autoplay={{ delay: 4500, disableOnInteraction: false, pauseOnMouseEnter: true }} pagination={{ clickable: true }} grabCursor loop spaceBetween={20} slidesPerView={1.08} breakpoints={{ 640: { slidesPerView: 1.7 }, 1000: { slidesPerView: 2.5 } }}>
      {photos.map(photo => <SwiperSlide key={photo.src}><figure><img src={photo.src} width="960" height="720" loading="lazy" decoding="async" alt={photo.alt} /><figcaption><span>{photo.caption}</span><span className="mono">{photo.context}</span></figcaption></figure></SwiperSlide>)}
    </Swiper>
  </div>;
}
