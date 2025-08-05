import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import './styles/ProductDetail.scss';

//components
import ProductContainer from '../components/ProductInfo/ProductContainer';
import ReviewContainer from '../components/ProductInfo/ReviewContainer';
import PurchaseGuide from '../components/ProductInfo/PurchaseGuide';

// 데이터 import
import scent_lightData from '../data/scent_lightData';
import artaccentData from '../data/artaccentData';
import livingmoodData from '../data/livingmoodData';

//styles
import './styles/ProductDetail.scss';

function ProductDetail() {
  const { id } = useParams();
  const [productData, setProductData] = useState(null);
  const [allData, setAllData] = useState([]);

  // 모든 데이터를 합치기
  useEffect(() => {
    const combinedData = [
      ...scent_lightData,
      ...artaccentData,
      ...livingmoodData
    ];
    setAllData(combinedData);
  }, []);

  // ID에 해당하는 상품 찾기
  useEffect(() => {
    if (allData.length > 0 && id) {
      const product = allData.find(item => item.id === id);
      setProductData(product);
    }
  }, [allData, id]);

  // 페이지 로드 시 스크롤을 맨 위로 이동
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, [id]);

  if (!productData) {
    return (
      <div className='productdetail'>
        <div style={{ padding: '50px', textAlign: 'center' }}>
          <p>상품을 찾을 수 없습니다.</p>
        </div>
      </div>
    );
  }

  return (
    <div className='productdetail'>
        <ProductContainer productData={productData} />
        <ReviewContainer productData={productData} />
        <PurchaseGuide productData={productData} />
    </div>
  );
}

export default ProductDetail;
