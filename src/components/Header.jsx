import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

//styles
import './styles/Header.scss';

const Header = ({ onSearchClick, isSearchOpen, onMenuClick, isMenuOpen, onScrollChange }) => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isHomePage, setIsHomePage] = useState(false);
    const [hasScrolledOnce, setHasScrolledOnce] = useState(false);

    // 홈페이지 여부 확인
    useEffect(() => {
        setIsHomePage(location.pathname === '/');
    }, [location.pathname]);

    // 스크롤 이벤트 처리
    useEffect(() => {
        const handleScroll = () => {
            if (isHomePage) {
                // 모바일에서는 홈페이지에서도 넓은 헤더 사용하지 않음
                const isMobile = window.innerWidth <= 980;
                if (isMobile) {
                    setIsScrolled(false); // 모바일에서는 항상 작은 헤더
                } else {
                    // 스크롤이 10px 이상일 때 헤더 크기 변화
                    const scrolled = window.scrollY > 10;
                    setIsScrolled(scrolled);
                    if (scrolled && !hasScrolledOnce) {
                        setHasScrolledOnce(true);
                    }
                }
                // 부모 컴포넌트에 스크롤 상태 전달
                if (onScrollChange) {
                    onScrollChange(isMobile ? false : window.scrollY > 10);
                }
            }
        };

        if (isHomePage) {
            window.addEventListener('scroll', handleScroll);
            return () => window.removeEventListener('scroll', handleScroll);
        }
    }, [isHomePage, onScrollChange, hasScrolledOnce]);

    const handleUserClick = async () => {
        if (user) {
            try {
                alert('마이페이지는 준비중입니다.');
            } catch (error) {
                console.error('로그아웃 중 오류가 발생했습니다:', error);
            }
        } else {
            navigate('/login');
        }
    };

    // 메인 메뉴 클릭 핸들러
    const handleMainMenuClick = (category) => {
        let productPath = '';
        switch (category) {
            case 'Living Mood':
                productPath = '/products/living-mood';
                break;
            case 'Scent & Light':
                productPath = '/products/scent-light';
                break;
            case 'Art & Accent':
                productPath = '/products/art-accent';
                break;
            default:
                productPath = '/';
        }
        navigate(productPath);
        // 페이지 상단으로 스크롤
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: 'smooth'
        });
    };

    // 서브 메뉴 클릭 핸들러
    const handleSubMenuClick = (mainCategory, subCategory) => {
        let productPath = '';
        switch (mainCategory) {
            case 'Living Mood':
                productPath = '/products/living-mood';
                break;
            case 'Scent & Light':
                productPath = '/products/scent-light';
                break;
            case 'Art & Accent':
                productPath = '/products/art-accent';
                break;
            default:
                productPath = '/';
        }

        // 서브카테고리 정보를 URL 파라미터로 전달
        const encodedSubCategory = encodeURIComponent(subCategory);
        navigate(`${productPath}?subcategory=${encodedSubCategory}`);
        // 페이지 상단으로 스크롤
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: 'smooth'
        });
    };

    // 로고 클릭 핸들러
    const handleLogoClick = () => {
        // 현재 페이지가 홈페이지가 아닌 경우에만 홈페이지로 이동
        if (window.location.pathname !== '/') {
            navigate('/');
        }
        // 페이지 상단으로 스크롤
        window.scrollTo({
            top: 0,
            left: 0,
        });
    };

    return (
        <div className={`main-header ${isHomePage && !isScrolled && !hasScrolledOnce && window.innerWidth > 980 ? 'home-header' : ''}`}>
            <div className="header-left">
                <span className='logo'>
                    <button 
                        onClick={handleLogoClick}
                        style={{ 
                            background: 'none', 
                            border: 'none', 
                            padding: 0, 
                            margin: 0, 
                            cursor: 'pointer' 
                        }}
                    >
                        <img src={process.env.PUBLIC_URL + "/images/icons/logo_black.png"} alt="nicchia home" />
                    </button>
                </span>
            </div>
            <nav className="header-nav">
                <ul className="main-menu">
                    <li>
                        <button
                            className="main-menu-btn"
                            onClick={() => handleMainMenuClick('Living Mood')}
                        >
                            Living Mood
                        </button>
                        <ul className="sub-menu">
                            <li>
                                <button
                                    className="sub-menu-btn"
                                    onClick={() => handleSubMenuClick('Living Mood', 'Table Objects')}
                                >
                                    Table Objects
                                </button>
                            </li>
                            <li>
                                <button
                                    className="sub-menu-btn"
                                    onClick={() => handleSubMenuClick('Living Mood', 'Fabric & Soft')}
                                >
                                    Fabric & Soft
                                </button>
                            </li>
                            <li>
                                <button
                                    className="sub-menu-btn"
                                    onClick={() => handleSubMenuClick('Living Mood', 'Storage & Tray')}
                                >
                                    Storage & Tray
                                </button>
                            </li>
                        </ul>
                    </li>
                    <li>
                        <button
                            className="main-menu-btn"
                            onClick={() => handleMainMenuClick('Scent & Light')}
                        >
                            Scent & Light
                        </button>
                        <ul className="sub-menu">
                            <li>
                                <button
                                    className="sub-menu-btn"
                                    onClick={() => handleSubMenuClick('Scent & Light', 'Candle & Diffuser')}
                                >
                                    Candle & Diffuser
                                </button>
                            </li>
                            <li>
                                <button
                                    className="sub-menu-btn"
                                    onClick={() => handleSubMenuClick('Scent & Light', 'Lighting Object')}
                                >
                                    Lighting Object
                                </button>
                            </li>
                            <li>
                                <button
                                    className="sub-menu-btn"
                                    onClick={() => handleSubMenuClick('Scent & Light', 'Incense & Burner')}
                                >
                                    Incense & Burner
                                </button>
                            </li>
                        </ul>
                    </li>
                    <li>
                        <button
                            className="main-menu-btn"
                            onClick={() => handleMainMenuClick('Art & Accent')}
                        >
                            Art & Accent
                        </button>
                        <ul className="sub-menu">
                            <li>
                                <button
                                    className="sub-menu-btn"
                                    onClick={() => handleSubMenuClick('Art & Accent', 'Wall & Frame')}
                                >
                                    Wall & Frame
                                </button>
                            </li>
                            <li>
                                <button
                                    className="sub-menu-btn"
                                    onClick={() => handleSubMenuClick('Art & Accent', 'Ceramic & Sculpture')}
                                >
                                    Ceramic & Sculpture
                                </button>
                            </li>
                            <li>
                                <button
                                    className="sub-menu-btn"
                                    onClick={() => handleSubMenuClick('Art & Accent', 'Seasonal Object')}
                                >
                                    Seasonal Object
                                </button>
                            </li>
                        </ul>
                    </li>
                </ul>
            </nav>
            <div className="header-right">
                <div className="user-greeting">
                    {user ? (
                        <span className="greeting-text">{user.displayName || user.email}님, 환영합니다!</span>
                    ) : (
                        <span className="greeting-text">비회원님, 환영합니다!</span>
                    )}
                </div>
                <button id='search-btn' onClick={onSearchClick} style={{ background: 'none', border: 'none', padding: 0, margin: 0, cursor: 'pointer' }}>
                    <img src={process.env.PUBLIC_URL + "/images/icons/" + (isSearchOpen ? "xmark_dark.png" : "search_dark.png")}
                        alt={isSearchOpen ? "검색창 닫기" : "검색창 열기"}
                        className='icon-img' />
                </button>
                {user ? (
                    <button onClick={async () => {
                        try {
                            await logout();
                            navigate('/');
                        } catch (error) {
                            console.error('로그아웃 중 오류가 발생했습니다:', error);
                        }
                    }} style={{ background: 'none', border: 'none', padding: 0, margin: 0, cursor: 'pointer' }}>
                        <img src={process.env.PUBLIC_URL + "/images/icons/logout_dark.png"} alt="로그아웃" className='icon-img' />
                    </button>
                ) : (
                    <Link to="/login"><img src={process.env.PUBLIC_URL + "/images/icons/login_dark.png"} alt="로그인로 이동" className='icon-img' /></Link>
                )}
                <button onClick={handleUserClick} style={{ background: 'none', border: 'none', padding: 0, margin: 0, cursor: 'pointer' }}>
                    <img src={process.env.PUBLIC_URL + "/images/icons/user_dark.png"} alt={user ? "로그아웃" : "마이페이지로 이동"} className='icon-img' />
                </button>
                <button
                    onClick={() => {
                        if (!user) {
                            alert('로그인 먼저 해주세요.');
                        } else {
                            navigate('/cart');
                        }
                    }}
                    style={{ background: 'none', border: 'none', padding: 0, margin: 0, cursor: 'pointer' }}
                    aria-label="장바구니로 이동"
                >
                    <img src={process.env.PUBLIC_URL + "/images/icons/cart_dark.png"} alt="장바구니로 이동" className='icon-img' />
                </button>
                <button id='menu-btn' onClick={onMenuClick} style={{ background: 'none', border: 'none', padding: 0, margin: 0, cursor: 'pointer' }}>
                    <img src={process.env.PUBLIC_URL + "/images/icons/" + (isMenuOpen ? "xmark_dark.png" : "menu_dark.png")}
                        alt={isMenuOpen ? "메뉴 닫기" : "사이트맵 열기"}
                        className='icon-img' />
                </button>
            </div>
        </div>
    );
};

export default Header;