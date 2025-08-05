import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

import HomeSlider from '../components/HomeSlider';
import AboutNicchia from '../components/AboutNicchia';

const Home = ({ isScrolled }) => {
    const location = useLocation();
    const [localIsScrolled, setLocalIsScrolled] = useState(false);

    // 외부에서 전달받은 isScrolled가 있으면 사용, 없으면 로컬 상태 사용
    const scrolled = isScrolled !== undefined ? isScrolled : localIsScrolled;

    useEffect(() => {
        // isScrolled prop이 전달되지 않은 경우에만 로컬 스크롤 감지
        if (isScrolled === undefined) {
            const handleScroll = () => {
                setLocalIsScrolled(window.scrollY > 10);
            };

            window.addEventListener('scroll', handleScroll);
            return () => window.removeEventListener('scroll', handleScroll);
        }
    }, [isScrolled]);

    return (
        <div className={`home ${location.pathname === '/' && !scrolled ? 'home-with-header' : ''}`}>
            <div className="home-slider-section">
                <HomeSlider/>
            </div>
            <div className="about-nicchia-section">
                <AboutNicchia/>
            </div>
        </div>
    );
};

export default Home;