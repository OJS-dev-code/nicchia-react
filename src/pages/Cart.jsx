import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { auth } from '../firebase';

import CartContainer from '../components/CartContainer.jsx';
import './styles/Cart.scss';
const Cart = () => {
    const navigate = useNavigate();
    const [tab, setTab] = useState('domestic');
    const { cart, isLoading, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
    
    // 로그인 확인
    useEffect(() => {
        // 인증 상태 변경 감지
        const unsubscribe = auth.onAuthStateChanged((user) => {
            if (!user) {
                alert('로그인이 필요합니다.');
                navigate('/login');
            }
        });
        
        return () => unsubscribe();
    }, [navigate]);
    
    // 장바구니가 비어있는지 확인
    const isEmpty = cart.length === 0;
    
    // 로딩 중일 때 표시
    if (isLoading) {
        return (
            <div className='cart-container'>
                <div style={{ padding: '50px', textAlign: 'center' }}>
                    <p>장바구니를 불러오는 중...</p>
                </div>
            </div>
        );
    }
    
    return (
        <div className='cart-container'>
            <CartContainer
                type={tab}
                count={cart.length}
                otherCount={0}
                onTabChange={setTab}
                isEmpty={isEmpty}
                cartItems={cart}
                onRemoveItem={removeFromCart}
                onUpdateQuantity={updateQuantity}
                totalPrice={getCartTotal()}
                onClearCart={clearCart}
            />
        </div>
    )
}

export default Cart