import React from 'react'

import './ReviewContainer.scss';

const ReviewContainer = ({ productData }) => {
  // 상품 데이터가 없으면 로딩 표시
  if (!productData) {
    return (
      <section className="review-section">
        <div style={{ padding: '50px', textAlign: 'center' }}>
          <p>리뷰를 불러오는 중...</p>
        </div>
      </section>
    );
  }

  const { ratingAverage, reviewCount, ratingDistribution, reviews } = productData;

  // 별점 표시 함수
  const renderStars = (rating) => {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  // 별점 분포 계산
  const totalReviews = Object.values(ratingDistribution).reduce((sum, count) => sum + count, 0);
  const getBarHeight = (count) => {
    return totalReviews > 0 ? (count / totalReviews) * 100 : 0;
  };

  // 디버깅용 로그
  // console.log('Product Data:', productData);
  // console.log('Rating Distribution:', ratingDistribution);
  // console.log('Total Reviews:', totalReviews);
  // console.log('Rating Average:', ratingAverage);
  // console.log('Review Count:', reviewCount);
  // console.log('Reviews Array:', reviews);
  
  // 각 bar의 높이 계산 결과 확인
  // console.log('5점 bar height:', getBarHeight(ratingDistribution[5]));
  // console.log('4점 bar height:', getBarHeight(ratingDistribution[4]));
  // console.log('3점 bar height:', getBarHeight(ratingDistribution[3]));
  // console.log('2점 bar height:', getBarHeight(ratingDistribution[2]));
  // console.log('1점 bar height:', getBarHeight(ratingDistribution[1]));

  return (
    <section className="review-section">
        <h2 className="section-title">REVIEW</h2>
        <div className="review-summary">
          <div className="summary-satisfaction">
            <div className="summary-label">상품 만족도</div>
            <div className="summary-score">
              <span className="star">★</span> 
              <span className="score">{ratingAverage}</span> 
              <span className="slash">/</span> 
              <span className="total">5</span>
            </div>
          </div>
          <div className="summary-count">
            <div className="summary-label">리뷰수</div>
            <div className="count">{reviewCount}</div>
          </div>
          <div className="summary-graph">
                         <div style={{display:'flex', flexDirection:'row', gap:'8px', alignItems:'flex-end'}}>
               <div className="bar">
                 {ratingDistribution[5] > 0 && (
                   <div className="bar-fill" style={{height:`${getBarHeight(ratingDistribution[5])}%`, width:'100%'}}></div>
                 )}
               </div>
               <div className="bar">
                 {ratingDistribution[4] > 0 && (
                   <div className="bar-fill" style={{height:`${getBarHeight(ratingDistribution[4])}%`, width:'100%'}}></div>
                 )}
               </div>
               <div className="bar">
                 {ratingDistribution[3] > 0 && (
                   <div className="bar-fill" style={{height:`${getBarHeight(ratingDistribution[3])}%`, width:'100%'}}></div>
                 )}
               </div>
               <div className="bar">
                 {ratingDistribution[2] > 0 && (
                   <div className="bar-fill" style={{height:`${getBarHeight(ratingDistribution[2])}%`, width:'100%'}}></div>
                 )}
               </div>
               <div className="bar">
                 {ratingDistribution[1] > 0 && (
                   <div className="bar-fill" style={{height:`${getBarHeight(ratingDistribution[1])}%`, width:'100%'}}></div>
                 )}
               </div>
             </div>
            <div className="summary-graph-labels">
              <span>5점</span>
              <span>4점</span>
              <span>3점</span>
              <span>2점</span>
              <span>1점</span>
            </div>
          </div>
          <div className="summary-write">
            <div className="summary-label">당신의 경험을 공유하세요!</div>
            <button className="write-review-btn">리뷰 작성하기</button>
          </div>
        </div>
                 <div className="review-list">
           {reviews && reviews.map((review, idx) => (
             <div className="review-item" key={idx}>
               <div>
                 <p>{review.text}</p>
               </div>
               <div className="review-meta">
                 <span>{renderStars(review.rating)}</span>
                 <span>{review.userName}</span>
                 <span>{review.date}</span>
               </div>
             </div>
           ))}
           <div style={{ textAlign: 'center', padding: '20px', color: '#888' }}>
             <p>총 {reviewCount}개의 리뷰 중 {reviews ? reviews.length : 0}개 표시</p>
           </div>
         </div>
      </section>
  )
}

export default ReviewContainer