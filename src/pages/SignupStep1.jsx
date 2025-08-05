import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './styles/SignupStep1.scss';


function SignupStep1() {
    const navigate = useNavigate();
    // 약관 체크박스 상태
    const [agreements, setAgreements] = useState({
        all: false,
        terms1: false,
        terms2: false,
        terms3: false,
        terms4: false,
    });
    // 수신동의 토글
    const [smsAgree, setSmsAgree] = useState(false);
    const [emailAgree, setEmailAgree] = useState(false);
    // 소셜 로그인 모달
    const [socialLayer, setSocialLayer] = useState({ open: false, type: null });

    // 약관 전체동의/개별동의 핸들러
    const handleAllAgree = (checked) => {
        setAgreements({
            all: checked,
            terms1: checked,
            terms2: checked,
            terms3: checked,
            terms4: checked,
        });
    };
    const handleAgreement = (key, checked) => {
        const next = { ...agreements, [key]: checked };
        next.all = next.terms1 && next.terms2 && next.terms3 && next.terms4;
        setAgreements(next);
    };
    // 필수 약관 모두 체크 여부
    const requiredChecked = agreements.terms1 && agreements.terms2 && agreements.terms3;

    // 소셜 로그인 모달 내용
    const renderSocialLayer = () => {
        if (!socialLayer.open) return null;
        const type = socialLayer.type;
        const logo = type === 'kakao'
            ? <div className="social-mock-logo kakao">K</div>
            : <div className="social-mock-logo naver">N</div>;
        const title = type === 'kakao' ? '카카오 로그인' : '네이버 로그인';
        return (
            <div id="socialLoginLayer" style={{ display: 'block' }} onClick={() => setSocialLayer({ open: false, type: null })}>
                <div className="layer-content" onClick={e => e.stopPropagation()}>
                    <button className="close-btn" onClick={() => setSocialLayer({ open: false, type: null })}>×</button>
                    {logo}
                    <div className="social-mock-title">{title}</div>
                    <input type="text" placeholder="아이디 또는 이메일" style={{ width: '90%', height: 40, marginBottom: 12, padding: '0 10px', border: '1px solid #ddd', borderRadius: 4, fontSize: 15 }} />
                    <input type="password" placeholder="비밀번호" style={{ width: '90%', height: 40, marginBottom: 12, padding: '0 10px', border: '1px solid #ddd', borderRadius: 4, fontSize: 15 }} />
                    <button className="social-mock-btn" onClick={() => setSocialLayer({ open: false, type: null })}>로그인 성공</button>
                </div>
            </div>
        );
    };

    // 페이지 이동 핸들러
    const handleNext = () => {
        if (requiredChecked) navigate('/signupStep2');
    };
    const handleCancel = () => {
        navigate('/login');
    };
    const handleBack = () => {
        navigate('/');
    };

    return (
        <div className="container">
            {renderSocialLayer()}
            {/* 헤더 */}
            <header className="header">
                <div className="header-content">
                    <button className="back-btn" onClick={handleBack}>
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M15 18L9 12L15 6" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                    <h1 className="header-title">회원가입</h1>
                    <div className="header-menu">
                        <button className="link" onClick={() => navigate('/login')}>로그인</button>
                        <button className="icon-btn home-btn" aria-label="홈으로">
                            <Link to="/"><img src={process.env.PUBLIC_URL + '/images/icons/home.jpg'} alt="홈" style={{ width: 24, height: 24, display: 'block', objectFit: 'contain' }} /></Link>
                        </button>
                    </div>
                </div>
            </header>
            {/* 메인 콘텐츠 */}
            <main className="main-content">
                {/* 진행 단계 표시 */}
                <div className="progress-steps">
                    <div className="step active">
                        <div className="step-number">1</div>
                        <span className="step-text">약관동의</span>
                    </div>
                    <div className="step-line"></div>
                    <div className="step">
                        <div className="step-number">2</div>
                        <span className="step-text">정보입력</span>
                    </div>
                    <div className="step-line"></div>
                    <div className="step">
                        <div className="step-number">3</div>
                        <span className="step-text">가입완료</span>
                    </div>
                </div>
                {/* 소셜 로그인 섹션 */}
                <div className="social-login-section">
                    <div className="social-buttons">
                        <button className="social-btn kakao" style={{ background: 'none', border: 'none', padding: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%' }} onClick={() => setSocialLayer({ open: true, type: 'kakao' })}>
                            <img src={process.env.PUBLIC_URL + '/images/banners/realkakao.jpg'} alt="카카오로 로그인" style={{ width: 338, height: 'auto', objectFit: 'contain', display: 'block' }} />
                        </button>
                        <button className="social-btn naver" style={{ background: 'none', border: 'none', padding: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%' }} onClick={() => setSocialLayer({ open: true, type: 'naver' })}>
                            <img src={process.env.PUBLIC_URL + '/images/banners/realnaver.jpg'} alt="네이버로 로그인" style={{ width: 338, height: 'auto', objectFit: 'contain', display: 'block' }} />
                        </button>
                    </div>
                </div>
                {/* 구분선 */}
                <div className="divider">
                    <span>또는</span>
                </div>
                {/* 약관 동의 섹션 */}
                <div className="agreement-section">
                    <h2 className="section-title">이용약관 및 개인정보처리방침</h2>
                    {/* 전체 동의 */}
                    <div className="agreement-item main-agreement">
                        <label className="checkbox-container">
                            <input type="checkbox" className="checkbox-input" checked={agreements.all} onChange={e => handleAllAgree(e.target.checked)} />
                            <span className="checkmark"></span>
                            <span className="agreement-text">전체 동의</span>
                        </label>
                    </div>
                    {/* 개별 약관들 */}
                    <div className="agreement-list">
                        <div className="agreement-item">
                            <label className="checkbox-container">
                                <input type="checkbox" className="checkbox-input" checked={agreements.terms1} onChange={e => handleAgreement('terms1', e.target.checked)} />
                                <span className="checkmark"></span>
                                <span className="agreement-text">[필수] 서비스 이용약관 동의</span>
                            </label>
                            <button className="view-btn" type="button" onClick={() => alert('서비스 이용약관의 전체 내용을 확인합니다.')}>보기</button>
                        </div>
                        <div className="agreement-item">
                            <label className="checkbox-container">
                                <input type="checkbox" className="checkbox-input" checked={agreements.terms2} onChange={e => handleAgreement('terms2', e.target.checked)} />
                                <span className="checkmark"></span>
                                <span className="agreement-text">[필수] 개인정보처리방침 동의</span>
                            </label>
                            <button className="view-btn" type="button" onClick={() => alert('개인정보처리방침의 전체 내용을 확인합니다.')}>보기</button>
                        </div>
                        <div className="agreement-item">
                            <label className="checkbox-container">
                                <input type="checkbox" className="checkbox-input" checked={agreements.terms3} onChange={e => handleAgreement('terms3', e.target.checked)} />
                                <span className="checkmark"></span>
                                <span className="agreement-text">[필수] 개인정보 제3자 제공 동의</span>
                            </label>
                            <button className="view-btn" type="button" onClick={() => alert('개인정보 제3자 제공 동의의 전체 내용을 확인합니다.')}>보기</button>
                        </div>
                        <div className="agreement-item">
                            <label className="checkbox-container">
                                <input type="checkbox" className="checkbox-input" checked={agreements.terms4} onChange={e => handleAgreement('terms4', e.target.checked)} />
                                <span className="checkmark"></span>
                                <span className="agreement-text">[선택] 마케팅 정보 수신 동의</span>
                            </label>
                            <button className="view-btn" type="button" onClick={() => alert('마케팅 정보 수신 동의의 전체 내용을 확인합니다.')}>보기</button>
                        </div>
                    </div>
                </div>
                {/* 수신 동의 섹션 */}
                <div className="reception-section">
                    <h3 className="reception-title">수신 동의</h3>
                    <div className="reception-items">
                        <div className="reception-item">
                            <span className="reception-text">SMS 수신 동의</span>
                            <div className={`toggle-switch${smsAgree ? ' active' : ''}`} onClick={() => setSmsAgree(v => !v)}></div>
                        </div>
                        <div className="reception-item">
                            <span className="reception-text">이메일 수신 동의</span>
                            <div className={`toggle-switch${emailAgree ? ' active' : ''}`} onClick={() => setEmailAgree(v => !v)}></div>
                        </div>
                    </div>
                </div>
            </main>
            {/* 다음/취소 버튼 */}
            <div className="button-section">
                <div className="button-group">
                    <button className="cancel-btn" type="button" onClick={handleCancel}>취소</button>
                    <button className="next-btn" type="button" onClick={handleNext} disabled={!requiredChecked}>다음</button>
                </div>
            </div>
        </div>
    );
}

export default SignupStep1; 