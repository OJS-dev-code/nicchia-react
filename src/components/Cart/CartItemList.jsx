import React from 'react';
import { useNavigate } from 'react-router-dom';
import './CartItemList.scss';

const CartItemList = ({ cartItems, onRemoveItem, onUpdateQuantity, totalPrice, onClearCart }) => {
  const navigate = useNavigate();
  
  const formatPrice = (price) => {
    return `KRW ${price.toLocaleString()}`;
  };

  const handleQuantityChange = (item, newQuantity) => {
    if (newQuantity >= 1) {
      onUpdateQuantity({
        ...item,
        quantity: newQuantity
      });
    }
  };

  return (
    <div className="cart-item-list">
      <div className="cart-items">
        {cartItems.map((item, index) => (
          <div key={`${item.id}-${item.color}-${index}`} className="cart-item">
            <div className="item-image">
              <img src={process.env.PUBLIC_URL + item.thumbnailImage} alt={item.name} />
            </div>
            <div className="item-details">
              <div className="item-info">
                <h3 className="item-name">{item.name}</h3>
                <p className="item-eng-name">{item.engName}</p>
                <p className="item-color">색상: {item.color}</p>
              </div>
              <div className="item-price">
                {item.discountRate > 0 ? (
                  <div>
                    <span className="original-price">{formatPrice(item.originalPrice)}</span>
                    <span className="discount-price">{formatPrice(item.discountedPrice)}</span>
                  </div>
                ) : (
                  <span className="price">{formatPrice(item.originalPrice)}</span>
                )}
              </div>
            </div>
            <div className="item-quantity">
              <div className="quantity-controls">
                <button 
                  className="quantity-btn minus" 
                  onClick={() => handleQuantityChange(item, item.quantity - 1)}
                  disabled={item.quantity <= 1}
                >
                  -
                </button>
                <span className="quantity">{item.quantity}</span>
                <button 
                  className="quantity-btn plus" 
                  onClick={() => handleQuantityChange(item, item.quantity + 1)}
                >
                  +
                </button>
              </div>
            </div>
            <div className="item-total">
              <span className="total-price">
                {formatPrice((item.discountRate > 0 ? item.discountedPrice : item.originalPrice) * item.quantity)}
              </span>
            </div>
            <div className="item-actions">
              <button 
                className="remove-btn" 
                onClick={() => onRemoveItem(item)}
              >
                <img 
                  src={process.env.PUBLIC_URL + '/images/icons/xmark_dark.png'} 
                  alt="삭제" 
                  className="remove-icon"
                />
              </button>
            </div>
          </div>
        ))}
      </div>
             <div className="cart-summary">
         <div className="total-section">
           <div className="price-breakdown">
             <div className="price-row">
               <span className="price-label">총 상품금액:</span>
               <span className="price-amount">{formatPrice(totalPrice)}</span>
             </div>
             <div className="price-row">
               <span className="price-label">배송비:</span>
               <span className="price-amount">KRW 3,000</span>
             </div>
             <div className="price-row total-row">
               <span className="price-label">총 결제금액:</span>
               <span className="price-amount">{formatPrice(totalPrice + 3000)}</span>
             </div>
           </div>
         </div>
         <div className="cart-actions">
           <button 
             className="clear-cart-btn" 
             onClick={onClearCart}
           >
             장바구니 비우기
           </button>
         </div>
         <div className="checkout-buttons">
           <button 
             className="continue-shopping" 
             onClick={() => navigate('/')}
           >
             쇼핑 계속하기
           </button>
           <button className="checkout-btn">주문하기</button>
         </div>
       </div>
    </div>
  );
};

export default CartItemList; 