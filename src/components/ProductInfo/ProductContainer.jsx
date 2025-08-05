import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import { auth } from '../../firebase';
import CartModal from './CartModal';

import './ProductContainer.scss';

const ProductContainer = ({ productData }) => {
    const navigate = useNavigate();
    const [mainImage, setMainImage] = useState('');
    const [selectedColor, setSelectedColor] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [discountPrice, setDiscountPrice] = useState('');
    const [showCartModal, setShowCartModal] = useState(false);
    const { addToCart } = useCart();

    // 로그인 확인 함수
    const checkLogin = () => {
        if (!auth.currentUser) {
            alert('로그인이 필요합니다.');
            navigate('/login');
            return false;
        }
        return true;
    };

    // 메인 이미지 설정
    React.useEffect(() => {
        if (productData && productData.thumbnailImage && !mainImage) {
            setMainImage(productData.thumbnailImage);
        }
    }, [productData, mainImage]);

    // 상품 데이터가 없으면 로딩 표시
    if (!productData) {
        return (
            <div className="product-container">
                <div style={{ padding: '50px', textAlign: 'center' }}>
                    <p>상품 정보를 불러오는 중...</p>
                </div>
            </div>
        );
    }

    // 가격 포맷팅
    const formatPrice = (price) => {
        return `KRW ${price.toLocaleString()}`;
    };

    // 할인율 계산
    const discountRate = productData.discountRate || 0;
    const originalPrice = productData.originalPrice;
    const discountedPrice = productData.discountedPrice;

    // 썸네일 이미지들 (detailImages가 있으면 사용, 없으면 빈 배열)
    const thumbnails = productData.detailImages || [];

    return (
        <div className="product-container">
            {/* Product Images */}
            <div className="product-images">
                <div className="main-image">
                    {mainImage && (
                        <img src={process.env.PUBLIC_URL + mainImage} alt={productData.name} />
                    )}
                </div>
                <div className="thumbnail-images">
                    {thumbnails.length > 0 ? (
                        thumbnails.map((src, idx) => (
                            <img
                                key={idx}
                                src={process.env.PUBLIC_URL + src}
                                alt={`썸네일${idx}`}
                                className={`thumbnail${mainImage === src ? ' active' : ''}`}
                                onClick={() => setMainImage(src)}
                            />
                        ))
                    ) : (
                        <div 
                            style={{
                                width: '64px',
                                height: '64px',
                                backgroundColor: '#e0e0e0',
                                borderRadius: '8px',
                                display: 'inline-block',
                                marginRight: '8px'
                            }}
                        />
                    )}
                </div>
            </div>
            {/* Product Details */}
            <div className="product-details">
                <h1 className="product-title">{productData.name}</h1>
                <p>{productData.engName}</p>
                {discountRate > 0 && (
                    <div className="discount-badge">{discountRate}% OFF</div>
                )}
                <div className="price">{formatPrice(originalPrice)}</div>
                {discountRate > 0 && (
                    <div className="discount-price">{formatPrice(discountedPrice)}</div>
                )}
                <div className="product-description">
                    <p>{productData.description}</p>
                    {productData.dimensions && (
                        <p>크기: {productData.dimensions.width} x {productData.dimensions.height}</p>
                    )}
                    {productData.capacity && (
                        <p>용량: {productData.capacity}</p>
                    )}
                    {productData.components && (
                        <p>구성: {productData.components.join(', ')}</p>
                    )}
                    {productData.precautions && (
                        <div>
                            <br />
                            <strong>유의사항</strong><br />
                            {productData.precautions}
                        </div>
                    )}
                </div>
                <div className="product-attributes">
                    <div className="attribute">
                        <label>Color</label>
                        <select value={selectedColor} onChange={(e) => setSelectedColor(e.target.value)}>
                            <option value="">색상을 선택해주세요</option>
                            {productData.colors.map((color, index) => (
                                <option key={index} value={color}>{color}</option>
                            ))}
                        </select>
                    </div>
                </div>
                
                {/* 선택된 상품 정보 표시 */}
                {selectedColor && (
                    <div className="selected-item">
                        <div className="item-info">
                            <span className="item-color">{selectedColor}</span>
                            <div className="quantity-controls">
                                <button 
                                    className="quantity-btn minus" 
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    disabled={quantity <= 1}
                                >
                                    -
                                </button>
                                <span className="quantity">{quantity}</span>
                                <button 
                                    className="quantity-btn plus" 
                                    onClick={() => setQuantity(quantity + 1)}
                                >
                                    +
                                </button>
                            </div>
                            <button className="remove-btn">×</button>
                        </div>
                        <div className="item-price">
                            {formatPrice((discountRate > 0 ? discountedPrice : originalPrice) * quantity)}
                        </div>
                    </div>
                )}
                
                <div className="action-buttons">
                    <button className="wishlist-btn"><i className="far fa-heart"></i></button>
                    <button 
                        className="cart-btn" 
                        onClick={() => {
                            if (!checkLogin()) return;
                            
                            if (selectedColor) {
                                addToCart({
                                    ...productData,
                                    color: selectedColor,
                                    quantity: quantity
                                });
                                setShowCartModal(true);
                            } else {
                                alert('색상을 선택해주세요.');
                            }
                        }}
                    >
                        <i className="fas fa-shopping-cart"></i>
                    </button>
                    <button 
                        className="buy-btn"
                        onClick={() => {
                            if (!checkLogin()) return;
                            
                            if (selectedColor) {
                                // 구매하기 로직 (나중에 구현)
                                alert('구매 기능은 준비 중입니다.');
                            } else {
                                alert('색상을 선택해주세요.');
                            }
                        }}
                    >
                        구매하기
                    </button>
                </div>
            </div>
            
            {/* Cart Modal */}
            <CartModal 
                isOpen={showCartModal}
                onClose={() => setShowCartModal(false)}
                onContinueShopping={() => {
                    setSelectedColor('');
                    setQuantity(1);
                }}
            />
        </div>
    )
}

export default ProductContainer