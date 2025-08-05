import React, { useState } from 'react';
import {Link} from 'react-router-dom'
import NewsletterModal from './NewsletterModal';

import './styles/Footer.scss';

const Footer = () => {
    const [email, setEmail] = useState('');
    const [isAgreed, setIsAgreed] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [emailError, setEmailError] = useState('');

    // 이메일 유효성 검사
    const validateEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    // 폼 제출 핸들러
    const handleSubmit = (e) => {
        e.preventDefault();
        
        // 이메일 유효성 검사
        if (!email) {
            setEmailError('이메일을 입력해주세요.');
            return;
        }
        
        if (!validateEmail(email)) {
            setEmailError('올바른 이메일 형식을 입력해주세요.');
            return;
        }
        
        // 동의 체크 확인
        if (!isAgreed) {
            alert('개인정보 수집 및 이용에 동의해주세요.');
            return;
        }
        
        // 에러 초기화
        setEmailError('');
        
        // 모달 표시
        setShowModal(true);
        
        // 폼 초기화
        setEmail('');
        setIsAgreed(false);
    };

    return (
        <footer className='footer'>
            <div className="newsletter-footer">
                <div className="newsletter-title"></div>
                <form onSubmit={handleSubmit} className="newsletter-form">
                    <input 
                        type="email" 
                        className="newsletter-input" 
                        value={email}
                        onChange={(e) => {
                            setEmail(e.target.value);
                            if (emailError) setEmailError('');
                        }}
                        placeholder="이메일을 입력하세요"
                    />
                    {emailError && <div className="email-error">{emailError}</div>}
                    <div className="newsletter-checkbox-row">
                        <input 
                            type="checkbox" 
                            id="newsletter-agree" 
                            checked={isAgreed}
                            onChange={(e) => setIsAgreed(e.target.checked)}
                        />
                        <label htmlFor="newsletter-agree">선택적 개인정보의 수집 및 이용에 대한 동의</label>
                    </div>
                    <button type="submit" className="newsletter-btn">구독하기</button>
                </form>
            </div>
            <div className="footer-social-qr">
                <div className="footer-social-block">
                    <div className="footer-social-title">팔로우하세요</div>
                    <div className="footer-social-icons">
                        <img src={process.env.PUBLIC_URL + "/images/icons/instagram.png"} alt="Nicchia Instagram " />
                        <img src={process.env.PUBLIC_URL + "/images/icons/facebook.png"} alt="Nicchia Facebook" />
                        <img src={process.env.PUBLIC_URL + "/images/icons/youtube.png"} alt="Nicchia Youtube" />
                        <img src={process.env.PUBLIC_URL + "/images/icons/tiktok.png"} alt="Nicchia Tiktok" />
                    </div>
                </div>
                <div className='footer-qr-block'>
                    <div className="footer-qr-title">니치아 APP 다운로드</div>
                    <img src={process.env.PUBLIC_URL + "/images/icons/qr.png"} alt="Nicchia App Download QR Code" />
                </div>
            </div>
            <div className="footer-bottom-section">
                <div className="footer-bottom-section">
                    <div className='footer-links-row'>
                        <div className="footer-links-col">
                            <div className="footer-links-title">정책</div>
                            <ul>
                                <li><Link to="/">이용약관</Link></li>
                                <li><Link to="/">개인정보처리방침</Link></li>
                                <li><Link to="/">쿠키 정책</Link></li>
                                <li><Link to="/">쿠키 설정</Link></li>
                                <li><Link to="/">위치기반서비스 이용약관</Link></li>
                            </ul>
                        </div>
                        <div className="footer-links-col">
                            <div className="footer-links-title">회사</div>
                            <ul>
                                <li><Link to="/">채용 정보</Link></li>
                                <li><Link to="/">프레스센터</Link></li>
                            </ul>
                        </div>
                        <div className="footer-links-col">
                            <div className="footer-links-title">연락처</div>
                            <ul>
                                <li><Link to="/">연락처</Link></li>
                                <li><Link to="/">도움말</Link></li>
                                <li><Link to="/">B2B문의</Link></li>
                                <li><Link to="/">매장</Link></li>
                                <li><Link to="/">00-0000-0000</Link></li>
                            </ul>
                        </div>
                    </div>
                    <div className="footer-company-info">
                        <ul className='footer-company-list'>
                            <li>000 주식회사</li>
                            <li>사업자등록번호 : 000-00-00000</li>
                            <li>대표자 : 00000</li>
                            <li>서울시 중구 000로 000,000</li>
                            <li>대표번호: 000-000-0000</li>
                            <li>이메일: 00000@0000.com</li>
                            <li>통신판매업신고: 제0000-000-0000호</li>
                            <li><Link to="/">개인정보처리방침</Link></li>
                            <li><Link to="/">이용약관</Link></li>
                        </ul>
                    </div>
                </div>
            </div>
            <NewsletterModal isOpen={showModal} onClose={() => setShowModal(false)} />
        </footer>
    )
}

export default Footer;