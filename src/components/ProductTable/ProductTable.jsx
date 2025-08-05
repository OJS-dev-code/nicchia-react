import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import TopVisual from './TopVisual';
import ProductList from './ProductList';
import './ProductTable.scss';

// 데이터 import
import scent_lightData from '../../data/scent_lightData';
import artaccentData from '../../data/artaccentData';
import livingmoodData from '../../data/livingmoodData';

const ProductTable = () => {
  const { category } = useParams();
  const [data, setData] = useState([]);
  const [categoryTitle, setCategoryTitle] = useState('');
  const [selectedSubCategory, setSelectedSubCategory] = useState('All');
  const [filteredData, setFilteredData] = useState([]);

  console.log('ProductTable - selectedSubCategory:', selectedSubCategory);

  console.log('ProductTable rendered with category:', category);

  // 카테고리에 따른 데이터 설정
  useEffect(() => {
    console.log('Setting data for category:', category);
    switch (category) {
      case 'scent-light':
        console.log('Loading scent_lightData:', scent_lightData.length, 'items');
        setData(scent_lightData);
        setCategoryTitle('Scent & Light');
        break;
      case 'art-accent':
        console.log('Loading artaccentData:', artaccentData.length, 'items');
        setData(artaccentData);
        setCategoryTitle('Art & Accent');
        break;
      case 'living-mood':
        console.log('Loading livingmoodData:', livingmoodData.length, 'items');
        setData(livingmoodData);
        setCategoryTitle('Living Mood');
        break;
      default:
        console.log('Unknown category:', category);
        setData([]);
        setCategoryTitle('');
    }
    // 카테고리가 변경될 때 서브카테고리를 'All'로 리셋 (URL에 서브카테고리 파라미터가 없을 때만)
    const urlParams = new URLSearchParams(window.location.search);
    const subcategoryFromURL = urlParams.get('subcategory');
    if (!subcategoryFromURL) {
      setSelectedSubCategory('All');
    }
  }, [category]);

  // 서브카테고리 변경 시 데이터 필터링
  useEffect(() => {
    if (selectedSubCategory === 'All') {
      setFilteredData(data);
    } else {
      const filtered = data.filter(item => item.subCategory === selectedSubCategory);
      setFilteredData(filtered);
    }
  }, [data, selectedSubCategory]);

  // 필터링된 데이터 로그 출력
  useEffect(() => {
    console.log('Filtered data for subcategory:', selectedSubCategory, 'items:', filteredData.length);
  }, [selectedSubCategory, filteredData.length]);

  // 서브카테고리 변경 핸들러
  const handleSubCategoryChange = (subCategory) => {
    console.log('Subcategory changed to:', subCategory);
    setSelectedSubCategory(subCategory);
  };

  console.log('Current data length:', data.length);
  console.log('Category title:', categoryTitle);
  console.log('Selected subcategory:', selectedSubCategory);
  console.log('Filtered data length:', filteredData.length);

  if (!data.length) {
    console.log('No data, showing loading...');
    return (
      <div className="product-table">
        <div className="loading">로딩 중...</div>
      </div>
    );
  }

  console.log('Rendering TopVisual and ProductList with filtered data');
  return (
    <div className="product-table">
      <TopVisual 
        category={categoryTitle} 
        data={data} 
        onSubCategoryChange={handleSubCategoryChange}
        selectedSubCategory={selectedSubCategory}
      />
      <ProductList data={filteredData} />
    </div>
  );
};

export default ProductTable; 