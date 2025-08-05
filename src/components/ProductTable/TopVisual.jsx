import React, { useState, useEffect, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCards } from 'swiper/modules';
import { useSearchParams, useNavigate } from 'react-router-dom';
import 'swiper/css';
import 'swiper/css/effect-cards';
import './TopVisual.scss';

const TopVisual = ({ category, data, onSubCategoryChange, selectedSubCategory: parentSelectedSubCategory }) => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [subCategories, setSubCategories] = useState([]);
  const [randomFixedImage, setRandomFixedImage] = useState('');
  const [randomSliderImages, setRandomSliderImages] = useState([]);
  const [randomFixedProduct, setRandomFixedProduct] = useState(null);
  const [randomSliderProducts, setRandomSliderProducts] = useState([]);
  const swiperRef = useRef(null);

  // 현재 선택된 서브카테고리 (부모로부터 받은 값 우선, URL 파라미터, 기본값 순서)
  const getCurrentSelectedSubCategory = () => {
    if (parentSelectedSubCategory) {
      return parentSelectedSubCategory;
    }
    const subcategoryFromURL = searchParams.get('subcategory');
    if (subcategoryFromURL) {
      return decodeURIComponent(subcategoryFromURL);
    }
    return 'All';
  };

  // 서브카테고리 순서 정의
  const getSubCategoryOrder = (category) => {
    switch (category) {
      case 'Living Mood':
        return ['Table Objects', 'Fabric & Soft', 'Storage & Tray'];
      case 'Scent & Light':
        return ['Candle & Diffuser', 'Lighting Object', 'Incense & Burner'];
      case 'Art & Accent':
        return ['Wall & Frame', 'Ceramic & Sculpture', 'Seasonal Object'];
      default:
        return [];
    }
  };

  // URL 파라미터에서 서브카테고리 읽기 및 부모 컴포넌트에 전달 (한 번만 실행)
  useEffect(() => {
    const subcategoryFromURL = searchParams.get('subcategory');
    if (subcategoryFromURL && onSubCategoryChange) {
      const decodedSubCategory = decodeURIComponent(subcategoryFromURL);
      console.log('Setting subcategory from URL:', decodedSubCategory);
      onSubCategoryChange(decodedSubCategory);
    }
  }, [searchParams]); // onSubCategoryChange 의존성 제거

  // 서브카테고리 추출 및 정렬
  useEffect(() => {
    if (data && data.length > 0) {
      const uniqueSubCategories = [...new Set(data.map(item => item.subCategory))];
      const order = getSubCategoryOrder(category);
      
      // 지정된 순서대로 정렬
      const sortedSubCategories = uniqueSubCategories.sort((a, b) => {
        const aIndex = order.indexOf(a);
        const bIndex = order.indexOf(b);
        
        // 순서에 없는 항목은 맨 뒤로
        if (aIndex === -1 && bIndex === -1) return 0;
        if (aIndex === -1) return 1;
        if (bIndex === -1) return -1;
        
        return aIndex - bIndex;
      });
      
      setSubCategories(['All', ...sortedSubCategories]);
    }
  }, [data, category]);

  // 랜덤 이미지 설정
  useEffect(() => {
    if (data && data.length > 0) {
      // 고정 이미지 랜덤 선택
      const randomIndex = Math.floor(Math.random() * data.length);
      const randomProduct = data[randomIndex];
      setRandomFixedImage(randomProduct.thumbnailImage);
      setRandomFixedProduct(randomProduct);

      // 슬라이더용 이미지 7개 랜덤 선택
      const shuffled = [...data].sort(() => 0.5 - Math.random());
      const selectedProducts = shuffled.slice(0, 7);
      const selectedImages = selectedProducts.map(item => item.thumbnailImage);
      setRandomSliderImages(selectedImages);
      setRandomSliderProducts(selectedProducts);
    }
  }, [data]);

  // 서브카테고리 변경 핸들러
  const handleSubCategoryChange = (subCategory) => {
    console.log('TopVisual: handleSubCategoryChange called with:', subCategory);
    // 부모 컴포넌트에 선택된 서브카테고리 전달
    if (onSubCategoryChange) {
      onSubCategoryChange(subCategory);
    }
  };

  // 슬라이드 변경 핸들러 (루프 기능)
  const handleSlideChange = () => {
    if (!swiperRef.current) return;
    const swiper = swiperRef.current.swiper;
    // 마지막 슬라이드에서 첫 슬라이드로 이동
    if (swiper.activeIndex === randomSliderImages.length - 1) {
      setTimeout(() => {
        swiper.slideTo(0);
      }, 1000); // 약간의 딜레이
    }
  };

  // 상품 상세 페이지로 이동하는 핸들러
  const handleProductClick = (product) => {
    if (product && product.id) {
      navigate(`/productdetail/${product.id}`);
      // 페이지 이동 후 스크롤을 맨 위로 이동
      setTimeout(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
      }, 100);
    }
  };

  console.log('TopVisual render - currentSelectedSubCategory:', getCurrentSelectedSubCategory());
  console.log('TopVisual render - subCategories:', subCategories);
  
  return (
    <div className="top-visual">
      {/* 대분류 제목 */}
      <div className="category-title">
        <h2>{category}</h2>
      </div>
      
      {/* 카테고리 버튼들 */}
      <div className="category-buttons">
        {subCategories.map((subCategory) => {
          const isActive = getCurrentSelectedSubCategory() === subCategory;
          return (
            <button
              key={subCategory}
              className={`category-btn ${isActive ? 'active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Button clicked:', subCategory);
                handleSubCategoryChange(subCategory);
              }}
              onMouseDown={(e) => {
                e.preventDefault();
                console.log('Mouse down on:', subCategory);
              }}
              onMouseUp={(e) => {
                console.log('Mouse up on:', subCategory);
              }}
              onMouseEnter={() => {
                console.log('Mouse enter on:', subCategory);
              }}
              onMouseLeave={() => {
                console.log('Mouse leave on:', subCategory);
              }}
              style={{ 
                position: 'relative', 
                zIndex: 1000,
                pointerEvents: 'auto',
                userSelect: 'none',
                cursor: 'pointer'
              }}
            >
              {subCategory}
            </button>
          );
        })}
      </div>

      {/* 비주얼 영역 */}
      <div className="visual-container">
        {/* 왼쪽 고정 이미지 */}
        <div className="fixed-image-section">
          {randomFixedImage && randomFixedProduct && (
            <div 
              className="fixed-image-container"
              onClick={() => handleProductClick(randomFixedProduct)}
              style={{ cursor: 'pointer' }}
            >
              <img 
                src={process.env.PUBLIC_URL + randomFixedImage} 
                alt={category}
                className="fixed-image"
              />
            </div>
          )}
        </div>

        {/* 오른쪽 카드 슬라이더 */}
        <div className="slider-section">
          <Swiper
            ref={swiperRef}
            effect={'cards'}
            grabCursor={true}
            modules={[EffectCards]}
            onSlideChange={handleSlideChange}
            className="card-swiper"
          >
            {randomSliderImages.map((image, index) => (
              <SwiperSlide key={index}>
                {image && randomSliderProducts[index] && (
                  <div 
                    className="slider-image-container"
                    onClick={() => handleProductClick(randomSliderProducts[index])}
                    style={{ cursor: 'pointer' }}
                  >
                    <img 
                      src={process.env.PUBLIC_URL + image} 
                      alt={`${category} product ${index + 1}`}
                      className="slider-image"
                    />
                  </div>
                )}
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
};

export default TopVisual; 