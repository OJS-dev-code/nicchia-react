import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './CartHeader.scss';

const CartHeader = () => {
    const navigate = useNavigate();
    return (
        <header className="cart-header">
            <button className="cart-back-btn" onClick={() => navigate(-1)} aria-label="뒤로가기">
                <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M15 18l-6-6 6-6" stroke="#222" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </button>
            <button className="cart-breadcrumb" aria-label="홈으로">
                    <Link to="/"><img src={process.env.PUBLIC_URL + '/images/icons/home.jpg'} alt="홈" style={{ width: 24, height: 24, display: 'block', objectFit: 'contain' }} /></Link>
            </button>
            <h1>장바구니</h1>
            <div className="cart-steps">
                <span className="active">1.장바구니</span>
                <span className="arrow">&gt;</span>
                <span>2.주문서 작성</span>
                <span className="arrow">&gt;</span>
                <span>3.주문완료</span>
            </div>
        </header>
    );
};

export default CartHeader;
