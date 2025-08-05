import React from "react";
import CartHeader from "./Cart/CartHeader";
import CartTabs from "./Cart/CartTabs";
import CartEmptyBox from "./Cart/CartEmptyBox";
import CartGuide from "./Cart/CartGuide";
import CartItemList from "./Cart/CartItemList";

import './styles/CartContainer.scss'


const CartContainer = ({ type, count, otherCount, onTabChange, isEmpty, cartItems, onRemoveItem, onUpdateQuantity, totalPrice, onClearCart }) => (
  <div className="cart-container">
    <CartHeader />
    <CartTabs
      activeTab={type}
      domesticCount={type === 'domestic' ? count : otherCount}
      overseasCount={type === 'overseas' ? count : otherCount}
      onTabChange={onTabChange}
    />
    <div className="cart-section">
      {isEmpty ? <CartEmptyBox /> : <CartItemList cartItems={cartItems} onRemoveItem={onRemoveItem} onUpdateQuantity={onUpdateQuantity} totalPrice={totalPrice} onClearCart={onClearCart} />}
    </div>
    <CartGuide />
  </div>
);

export default CartContainer; 