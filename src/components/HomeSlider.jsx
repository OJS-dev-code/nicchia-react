import React, { useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import './styles/HomeSlider.scss';

const HomeSlider = () => {
    const swiperRef = useRef(null);
    const fillRef = useRef(null);
    const [slideDurations, setSlideDurations] = useState([]);
    const [isInitialized, setIsInitialized] = useState(false);
    const [currentSlide, setCurrentSlide] = useState(1);

    const slides = [
        { src: "videos/slides/video01.mp4", type: "video" },
        { src: "videos/slides/video02.mp4", type: "video" },
        { src: "videos/slides/video03.mp4", type: "video" },
        { src: "videos/slides/video04.mp4", type: "video" },
        { src: "videos/slides/video05.mp4", type: "video" },
        { src: "videos/slides/video06.mp4", type: "video" },
        { src: "videos/slides/video07.mp4", type: "video" },
        { src: "videos/slides/video08.mp4", type: "video" },
        { src: "videos/slides/video09.mp4", type: "video" },
        { src: "videos/slides/video10.mp4", type: "video" }
    ];

    // 슬라이드별 duration 계산
    useEffect(() => {
        const calculateDurations = async () => {
            const durations = await Promise.all(
                slides.map(async (slide, index) => {
                    if (slide.type === 'video') {
                        return new Promise((resolve) => {
                            const video = document.createElement('video');
                            video.src = slide.src;
                            video.addEventListener('loadedmetadata', () => {
                                resolve(video.duration * 1000);
                            });
                            video.addEventListener('error', () => {
                                resolve(5000); // 에러 시 기본 5초
                            });
                        });
                    } else {
                        return Promise.resolve(5000); // gif나 이미지 기본 5초
                    }
                })
            );
            setSlideDurations(durations);
        };

        calculateDurations();
    }, []);

    // Swiper 초기화 및 이벤트 설정
    useEffect(() => {
        if (slideDurations.length === 0 || !swiperRef.current) return;

        const swiper = swiperRef.current.swiper;
        const n = slides.length;

        // 누적 프로그레스바 애니메이션 함수
        const animateCumulativeProgress = () => {
            const idx = swiper.realIndex;
            const fill = fillRef.current;
            
            if (!fill) return;

            // 1. 현재 슬라이드 시작 시, fill을 transition 없이 (idx/n)로 맞춤
            fill.style.transition = 'none';
            fill.style.width = (idx / n) * 100 + '%';
            
            // 2. 다음 슬라이드 duration만큼 애니메이션
            setTimeout(() => {
                fill.style.transition = `width ${slideDurations[idx]}ms linear`;
                fill.style.width = ((idx + 1) / n) * 100 + '%';
            }, 50);
        };

        // 슬라이드 변경 이벤트
        swiper.on('slideChange', function() {
            animateCumulativeProgress();
            swiper.params.autoplay.delay = slideDurations[swiper.realIndex];
            swiper.autoplay.start();
            setCurrentSlide(swiper.realIndex + 1);
        });

        // 초기화: 첫 슬라이드의 1/n만큼 바로 보이게
        const fill = fillRef.current;
        if (fill) {
            fill.style.transition = 'none';
            fill.style.width = '0%';
            setTimeout(animateCumulativeProgress, 100);
        }

        setIsInitialized(true);
    }, [slideDurations]);

    return (
        <div className='homeslider'>
            <Swiper
                ref={swiperRef}
                className="home-swiper"
                modules={[Navigation, Pagination, Autoplay]}
                loop={true}
                navigation={{
                    nextEl: '.swiper-button-next',
                    prevEl: '.swiper-button-prev'
                }}
                pagination={{
                    el: '.swiper-pagination.swiper-pagination-fraction',
                    type: 'fraction',
                    formatFractionCurrent: n => String(n).padStart(2, '0'),
                    formatFractionTotal: n => String(n).padStart(2, '0'),
                }}
                autoplay={{
                    delay: slideDurations[0] || 5000,
                    disableOnInteraction: false
                }}
                speed={600}
            >
                {slides.map((slide, index) => (
                    <SwiperSlide key={index}>
                        {slide.type === 'video' ? (
                            <video 
                                src={slide.src} 
                                autoPlay 
                                muted 
                                loop 
                                playsInline
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover'
                                }}
                            />
                        ) : (
                            <img src={slide.src} alt={`슬라이드${index + 1}`} />
                        )}
                    </SwiperSlide>
                ))}
                
                <div className="swiper-button-prev"></div>
                <div className="swiper-pagination swiper-pagination-fraction"></div>
                <div className="swiper-button-next"></div>
                <div className="cumulative-progressbar">
                    <div ref={fillRef} className="fill"></div>
                </div>
                <div className="slide-number">
                    <span className="current-slide">{String(currentSlide).padStart(2, '0')}</span>
                    <span className="total-slides">/ {String(slides.length).padStart(2, '0')}</span>
                </div>
            </Swiper>
        </div>
    );
};

export default HomeSlider;