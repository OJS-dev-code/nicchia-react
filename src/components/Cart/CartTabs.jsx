import React from 'react';
import './CartTabs.scss';

const CartTabs = ({ activeTab, domesticCount, overseasCount, onTabChange }) => {
  return (
    <div className="cart-tabs">
      <button
        className={`tab${activeTab === 'domestic' ? ' active' : ''}`}
        onClick={() => onTabChange('domestic')}
      >
        국내배송상품 ({domesticCount})
      </button>
      <button
        className={`tab${activeTab === 'overseas' ? ' active' : ''}`}
        onClick={() => onTabChange('overseas')}
      >
        해외배송상품 ({overseasCount})
      </button>
    </div>
  );
};

export default CartTabs;
