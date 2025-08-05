import React, { useState } from 'react'

import './PurchaseGuide.scss';

const PurchaseGuide = ({ productData }) => {
    const [activeGuide, setActiveGuide] = useState(null);
    const guideList = [
        {
            title: '상품 결제정보',
            content: `고액결제의 경우 안전을 위해 카드사에서 확인전화를 드릴 수도 있습니다.\n확인과정에서 도난 카드의 사용이나 타인 명의의 주문등 정상적인 주문이 아니라고 판단될 경우 임의로 주문을 보류 또는 취소할 수 있습니다.\n\n무통장 입금은 상품 구매 대금은 PC뱅킹, 인터넷뱅킹, 텔레뱅킹 혹은 가까운 은행에서 직접 입금하시면 됩니다.\n주문시 입력한 입금자명과 실제입금자의 성명이 반드시 일치하여야 하며,\n7일 이내로 입금을 하셔야 하며 입금되지 않은 주문은 자동취소 됩니다.\n\n주문시 입력한 입금자명과 실제입금자명은 시스템을 통해 10분 단위로 업데이트 됩니다.\n입금 후 10분이 지나도 입금확인 처리가 안될 경우 정확히 성함을 기재 하지 않으셨거나\n시스템 오류이므로, 반드시 페이지 하단 채널톡을 통해 문의 부탁드립니다.`
        },
        {
            title: '배송안내',
            content: `배송방법: 택배\n배송지역: 전국지역\n배송비용: KRW 3,500\n배송기간: 1일 ~ 5일\n산간벽지나 도서지방은 별도의 추가금액을 지불하셔야 하는 경우가 있습니다.\n고객님께서 주문하신 상품은 입금 확인후 배송해 드립니다.\n다만, 상품종류에 따라서 상품의 배송이 다소 지연될 수 있습니다.\n이 경우 개별적으로 연락드리고 있으니 참조 부탁드립니다.`
        },
        {
            title: '교환 및 반품안내',
            content: `-상품 수령일로부터 7일 이내 반품 / 환불 가능합니다.\n-변심 반품의 경우 왕복배송비를 차감한 금액이 환불되며, 제품 및 포장 상태가 재판매 가능하여야 합니다.\n-동일상품 또는 동일상품 내 추가금액이 없는 옵션만 교환가능합니다.\n-상품 불량인 경우는 배송비를 포함한 전액이 환불됩니다.\n-출고 이후 환불요청 시 상품 회수 후 처리됩니다.\n-얼리 등 주문제작상품 / 카메라 / 밀봉포장상품 등은 변심에 따른 반품 / 환불이 불가합니다.\n-일부 완제품으로 수입된 상품의 경우 A/S가 불가합니다.\n-특정브랜드의 상품설명에 별도로 기입된 교환 / 환불 / AS 기준이 우선합니다.\n-상품의 색상과 이미지는 기기의 해상도에 따라 다르게 보일 수 있습니다.`
        }
    ];

    return (
        <section className="purchase-guide">
            <h2 className="section-title">구매안내</h2>
            <div className="guide-list">
                {guideList.map((g, idx) => (
                    <div className="guide-item" key={idx}>
                        <div className="guide-header" onClick={() => setActiveGuide(activeGuide === idx ? null : idx)}>
                            <span>{g.title}</span>
                            <i className={`fas fa-chevron-down${activeGuide === idx ? ' rotate' : ''}`}></i>
                        </div>
                        <div className="guide-content" style={{ display: activeGuide === idx ? 'block' : 'none' }}>
                            <p style={{ whiteSpace: 'pre-line' }}>{g.content}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default PurchaseGuide