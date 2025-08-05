import React from 'react';
import './CartEmptyBox.scss';

const CartEmptyBox = () => {
  return (
    <div className="cart-empty-box">
      <div className="cart-empty-message">장바구니가 비어있습니다.</div>
    </div>
  );
};

export default CartEmptyBox;
