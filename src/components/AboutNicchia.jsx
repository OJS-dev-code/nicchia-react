import React from 'react';

import './styles/AboutNicchia.scss';

const AboutNicchia = () => {
    const sandbgStyle = {
        background: "url('/images/sand-texture.jpg') center 30% / cover no-repeat",
      };
      
    return (
        <div className='aboutnicchia sand-bg' style={sandbgStyle}>
            <div className="brand-content">
                <h2 className="brand-title">About us</h2>
                <p className="brand-desc">
                    당신만의 틈, 니치아<br />
                    ‘니치아’는 이탈리아어 Nicchia에서 영감을 받아 탄생한 이름으로,<br />
                    작고 고요한 틈새, 소중한 것을 위한 공간, 그리고 감성이 쉬는 안식처를 뜻합니다.<br />
                    세상의 모든 공간에는 자기만의 결이 존재한다고 믿습니다.<br />
                    니치아는 그 틈 속 이야기들 채워줄 프리미엄 인테리어 소품 브랜드입니다.<br />
                    한정된 취향, 소수의 감성일지라도,<br />
                    그 깊이와 온기를 알아주는 곳이 있다면, 그건 분명 ‘니치아’일 것입니다.
                </p>
                <h2 className="brand-title philosophy">Brand Philosophy</h2>
                <p className="brand-desc">
                    니치아는 유행보다는 취향을 존중하는 디자인,<br />
                    소비보다는 감정을 담는 물건,<br />
                    결보다도 공간 안의 공기까지 바꾸는 존재감을 지향합니다.
                </p>
            </div>
        </div>
    );
};

export default AboutNicchia;