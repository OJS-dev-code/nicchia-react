import React, { useState, useEffect } from 'react'


import Header from './Header';
import SearchOverlay from './SearchOverlay';
import SitemapOverlay from './SitemapOverlay';
import MobileMenu from './MobileMenu';

const HeaderContainer = ({ onScrollChange }) => {
    const [showSearch, setShowSearch] = useState(false);
    const [showMenu, setShowMenu] = useState(false);
    const [showMobileMenu, setShowMobileMenu] = useState(false);

    // 아이콘 
    const isSearchOpen = showSearch;
    const isMenuOpen = showMenu;
    const handleSearchClick = () => setShowSearch(true);
    const handleMenuClick = () => {
        if (window.innerWidth <= 980) {
            setShowMobileMenu(true);
        } else {
            setShowMenu((prev) => !prev);
        }
    };
    
    return (
        <>
          <Header
            onSearchClick={isSearchOpen ? () => setShowSearch(false) : handleSearchClick}
            isSearchOpen={isSearchOpen}
            onMenuClick={handleMenuClick}
            isMenuOpen={isMenuOpen}
            onScrollChange={onScrollChange}
          />
          <SitemapOverlay open={isMenuOpen} onClose={() => setShowMenu(false)} />
          <SearchOverlay open={showSearch} onClose={() => setShowSearch(false)} />
          <MobileMenu open={showMobileMenu} onClose={() => setShowMobileMenu(false)} />
        </>
      );
    };

export default HeaderContainer;