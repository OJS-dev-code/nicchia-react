import React, { createContext, useState } from 'react';
import { Routes, Route, useLocation } from "react-router-dom";
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';

//pages
import Home from './pages/Home';
import Login from './pages/Login';
import SignupStep1 from './pages/SignupStep1';
import SignupStep2 from './pages/SignupStep2';
import AboutUs from './pages/AboutUs';
import Cart from './pages/Cart';
import ProductDetail from './pages/ProductDetail';



//components
import HeaderContainer from './components/HeaderContainer';
import Footer from './components/Footer';
import ProductTable from './components/ProductTable/ProductTable';

//styles
import './App.scss';

function App() {
    const location = useLocation();
    const currentPath = location.pathname;
    const [isScrolled, setIsScrolled] = useState(false);
    
    // 헤더와 푸터를 숨길 경로들
    const hideHeaderFooterPaths = ['/login', '/signupStep1', '/signupStep2', '/cart'];
    const shouldHideHeaderFooter = hideHeaderFooterPaths.includes(currentPath);

    const handleScrollChange = (scrolled) => {
        setIsScrolled(scrolled);
    };

    return (
        <AuthProvider>
            <CartProvider>
                <div className="App">
                    {!shouldHideHeaderFooter && <HeaderContainer onScrollChange={handleScrollChange} />}
                    <Routes>
                        <Route path="/" element={<Home isScrolled={isScrolled} />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/signupStep1" element={<SignupStep1 />} />
                        <Route path="/signupStep2" element={<SignupStep2 />} />
                        <Route path="/aboutnicchia" element={<AboutUs />} />
                        <Route path="/cart" element={<Cart />} />
                        <Route path="/products/:category" element={<ProductTable />} />
                        <Route path="/productdetail/:id" element={<ProductDetail />} />
                    </Routes>
                    {!shouldHideHeaderFooter && <Footer />}
                </div>
            </CartProvider>
        </AuthProvider>
    );
}

export default App;
