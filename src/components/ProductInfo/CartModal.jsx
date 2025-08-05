import React from 'react';
import { useNavigate } from 'react-router-dom';
import './CartModal.scss';

const CartModal = ({ isOpen, onClose, onContinueShopping }) => {
  const navigate = useNavigate();

  const handleCartClick = () => {
    onClose();
    navigate('/cart');
  };

  const handleContinueShopping = () => {
    onClose();
    onContinueShopping();
  };

  if (!isOpen) return null;

  return (
    <div className="cart-modal-overlay" onClick={onClose}>
      <div className="cart-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-content">
          <h3 className="modal-title">장바구니에 담았습니다.</h3>
          <p className="modal-subtitle">장바구니 페이지로 넘어가겠습니까?</p>
          <div className="modal-buttons">
            <button 
              className="continue-shopping-btn" 
              onClick={handleContinueShopping}
            >
              쇼핑 계속하기
            </button>
            <button 
              className="go-to-cart-btn" 
              onClick={handleCartClick}
            >
              장바구니 이동
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartModal; 