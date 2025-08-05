import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ProductList.scss';

const ProductList = ({ data }) => {
  const navigate = useNavigate();
  const [filteredData, setFilteredData] = useState([]);
  const [displayCount, setDisplayCount] = useState(10);
  const [filters, setFilters] = useState({
    color: '',
    rating: '',
    minPrice: '',
    maxPrice: ''
  });

  // 필터 옵션들
  const [showColorOptions, setShowColorOptions] = useState(false);
  const [showRatingOptions, setShowRatingOptions] = useState(false);
  const [showPriceOptions, setShowPriceOptions] = useState(false);

  // 옵션창 외부 클릭 시 닫기
  useEffect(() => {
    const handleClickOutside = (event) => {
      // 색상 옵션창 외부 클릭
      if (showColorOptions && !event.target.closest('.filter-group')) {
        setShowColorOptions(false);
      }
      // 별점 옵션창 외부 클릭
      if (showRatingOptions && !event.target.closest('.filter-group')) {
        setShowRatingOptions(false);
      }
      // 가격 옵션창 외부 클릭
      if (showPriceOptions && !event.target.closest('.filter-group')) {
        setShowPriceOptions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showColorOptions, showRatingOptions, showPriceOptions]);

  // 고유 색상 추출
  const uniqueColors = [...new Set(data.flatMap(item => item.colors))];
  
  // 가격 범위 계산
  const prices = data.map(item => item.discountedPrice);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);

  // 필터 적용
  useEffect(() => {
    let filtered = [...data];

    if (filters.color) {
      filtered = filtered.filter(item => item.colors.includes(filters.color));
    }

    if (filters.rating) {
      filtered = filtered.filter(item => item.ratingAverage >= parseInt(filters.rating));
    }

    if (filters.minPrice) {
      filtered = filtered.filter(item => item.discountedPrice >= parseInt(filters.minPrice));
    }

    if (filters.maxPrice) {
      filtered = filtered.filter(item => item.discountedPrice <= parseInt(filters.maxPrice));
    }

    setFilteredData(filtered);
    setDisplayCount(10); // 필터 변경 시 표시 개수 초기화
  }, [data, filters]);

  // 가격 포맷팅
  const formatPrice = (price) => {
    return `KRW ${price.toLocaleString()}`;
  };

  // 필터 초기화
  const clearFilters = () => {
    setFilters({
      color: '',
      rating: '',
      minPrice: '',
      maxPrice: ''
    });
  };

  // 상품 클릭 핸들러
  const handleProductClick = (product) => {
    navigate(`/productdetail/${product.id}`);
    // 페이지 이동 후 스크롤을 맨 위로 이동
    setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="product-list">
      {/* 필터 옵션들 */}
      <div className="filter-section">
        <div className="filter-buttons">
          {/* 색상 필터 */}
          <div className="filter-group">
            <button 
              className={`filter-btn ${filters.color ? 'active' : ''}`}
              onClick={() => setShowColorOptions(!showColorOptions)}
            >
              색상 {filters.color && `(${filters.color})`}
            </button>
            {showColorOptions && (
              <div className="filter-options">
                <button 
                  className="option-btn"
                  onClick={() => {
                    setFilters({...filters, color: ''});
                    setShowColorOptions(false);
                  }}
                >
                  전체
                </button>
                {uniqueColors.map(color => (
                  <button 
                    key={color}
                    className="option-btn"
                    onClick={() => {
                      setFilters({...filters, color});
                      setShowColorOptions(false);
                    }}
                  >
                    {color}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 별점 필터 */}
          <div className="filter-group">
            <button 
              className={`filter-btn ${filters.rating ? 'active' : ''}`}
              onClick={() => setShowRatingOptions(!showRatingOptions)}
            >
              {filters.rating ? (
                <div className="rating-stars">
                  {[...Array(5)].map((_, index) => (
                    <span 
                      key={index} 
                      className={`star ${index < parseInt(filters.rating) ? 'filled' : 'empty'}`}
                    >
                      ★
                    </span>
                  ))}
                </div>
              ) : (
                '별점'
              )}
            </button>
            {showRatingOptions && (
              <div className="filter-options">
                <button 
                  className="option-btn"
                  onClick={() => {
                    setFilters({...filters, rating: ''});
                    setShowRatingOptions(false);
                  }}
                >
                  전체
                </button>
                {[5, 4, 3, 2, 1].map(rating => (
                  <button 
                    key={rating}
                    className="option-btn"
                    onClick={() => {
                      setFilters({...filters, rating: rating.toString()});
                      setShowRatingOptions(false);
                    }}
                  >
                    <div className="rating-stars">
                      {[...Array(5)].map((_, index) => (
                        <span 
                          key={index} 
                          className={`star ${index < rating ? 'filled' : 'empty'}`}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 가격 필터 */}
          <div className="filter-group">
            <button 
              className={`filter-btn ${filters.minPrice || filters.maxPrice ? 'active' : ''}`}
              onClick={() => setShowPriceOptions(!showPriceOptions)}
            >
              가격 {filters.minPrice || filters.maxPrice ? '(설정됨)' : ''}
            </button>
            {showPriceOptions && (
              <div className="filter-options price-options">
                <div className="price-inputs">
                  <input
                    type="number"
                    placeholder="최소가격"
                    value={filters.minPrice}
                    onChange={(e) => setFilters({...filters, minPrice: e.target.value})}
                    className="price-input"
                  />
                  <span>~</span>
                  <input
                    type="number"
                    placeholder="최대가격"
                    value={filters.maxPrice}
                    onChange={(e) => setFilters({...filters, maxPrice: e.target.value})}
                    className="price-input"
                  />
                </div>
                <div className="price-buttons">
                  <button 
                    className="option-btn"
                    onClick={() => {
                      setFilters({...filters, minPrice: '', maxPrice: ''});
                      setShowPriceOptions(false);
                    }}
                  >
                    초기화
                  </button>
                  <button 
                    className="option-btn"
                    onClick={() => setShowPriceOptions(false)}
                  >
                    적용
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* 필터 초기화 */}
          {(filters.color || filters.rating || filters.minPrice || filters.maxPrice) && (
            <button className="clear-filters-btn" onClick={clearFilters}>
              필터 초기화
            </button>
          )}
        </div>
      </div>

      {/* 상품 그리드 */}
      <div className="products-grid">
        {filteredData.slice(0, displayCount).map((product) => (
          <div 
            key={product.id} 
            className="product-card"
            onClick={() => handleProductClick(product)}
          >
            <div className="product-image">
              <img 
                src={process.env.PUBLIC_URL + product.thumbnailImage} 
                alt={product.name}
              />
            </div>
            <div className="product-info">
              <h3 className="product-name">{product.name}</h3>
              <p className="product-eng-name">{product.engName}</p>
              <p className="product-price">{formatPrice(product.discountedPrice)}</p>
            </div>
          </div>
        ))}
      </div>

      {/* View More 버튼 */}
      {displayCount < filteredData.length && (
        <div className="view-more-section">
          <button 
            className="view-more-btn"
            onClick={() => setDisplayCount(prev => prev + 10)}
          >
            + View More
          </button>
        </div>
      )}

      {/* 결과 없음 */}
      {filteredData.length === 0 && (
        <div className="no-results">
          <p>조건에 맞는 상품이 없습니다.</p>
        </div>
      )}
    </div>
  );
};

export default ProductList; 