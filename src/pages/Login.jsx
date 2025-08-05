import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../firebase';
import { signInWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { useAuth } from '../contexts/AuthContext';
import './styles/Login.scss';



function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [secure, setSecure] = useState(false);
    const [socialLayer, setSocialLayer] = useState({ open: false, type: null });
    const navigate = useNavigate();
    const { user } = useAuth();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            
            // 사용자 이름이 없으면 이메일에서 추출해서 설정
            if (!userCredential.user.displayName) {
                const displayName = email.split('@')[0]; // 이메일의 @ 앞부분을 이름으로 사용
                await updateProfile(userCredential.user, {
                    displayName: displayName
                });
            }
            
            alert('로그인에 성공했습니다.');
            navigate('/'); // 홈페이지로 이동
        } catch (error) {
            alert('아이디 또는 비밀번호가 일치하지 않습니다.');
        }
    };

    // 원본과 동일한 소셜 로그인 모달 구조/클래스/id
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

    return (
        <div className="login-wrap">
            {renderSocialLayer()}
            <header className="login-header">
                <Link to="/">
                    <button className="icon-btn back-btn" aria-label="뒤로가기">
                        <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M15 18l-6-6 6-6" stroke="#222" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </button>
                </Link>
                <h1 className="login-title">로그인</h1>
                <button className="icon-btn home-btn" aria-label="홈으로">
                    <Link to="/"><img src={process.env.PUBLIC_URL + '/images/icons/home.jpg'} alt="홈" style={{ width: 24, height: 24, display: 'block', objectFit: 'contain' }} /></Link>
                </button>
            </header>
            <main className="login-main">
                <p className="login-desc">아이디와 비밀번호 입력 없이<br />1초 회원가입만으로 간편하게 로그인하세요.</p>
                <div className="social-login-area">
                    <button className="social-btn kakao" style={{ background: 'none', border: 'none', padding: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%', marginBottom: 16 }} onClick={() => setSocialLayer({ open: true, type: 'kakao' })}>
                        <img src={process.env.PUBLIC_URL + '/images/banners/realkakao.jpg'} alt="카카오" style={{ width: 440, height: 'auto', objectFit: 'contain', display: 'block' }} />
                    </button>
                    <button className="social-btn naver" style={{ background: 'none', border: 'none', padding: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%', marginBottom: 32 }} onClick={() => setSocialLayer({ open: true, type: 'naver' })}>
                        <img src={process.env.PUBLIC_URL + '/images/banners/realnaver.jpg'} alt="네이버" style={{ width: 440, height: 'auto', objectFit: 'contain', display: 'block' }} />
                    </button>
                    <div style={{ width: '100%', display: 'flex', justifyContent: 'center', margin: 0 }}>
                        <img src={process.env.PUBLIC_URL + '/images/banners/coupon123.jpg'} alt="쿠폰" style={{ width: 440, height: 'auto', objectFit: 'contain', display: 'block' }} />
                    </div>
                </div>
                <div className="divider"><span>또는</span></div>
                <div className="tab-area">
                    <button className="tab-btn active">기존 회원</button>
                    <button className="tab-btn">비회원 주문조회</button>
                </div>
                <form className="login-form" onSubmit={handleLogin}>
                    <div className="input-group">
                        <input
                            type="email"
                            className="input"
                            placeholder="이메일"
                            autoComplete="username"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="input-group">
                        <input
                            type="password"
                            className="input"
                            placeholder="비밀번호"
                            autoComplete="current-password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <div className="secure-row">
                        <label className="secure-switch">
                            <input
                                type="checkbox"
                                checked={secure}
                                onChange={e => setSecure(e.target.checked)}
                            />
                            <span className="slider"></span>
                            <span className="label-text">보안접속</span>
                        </label>
                    </div>
                    <button type="submit" className="login-btn">로그인</button>
                </form>
                <div className="login-links">
                    <button type="button" className="link" onClick={() => alert('아이디 찾기 기능 준비 중입니다.')}>아이디찾기</button>
                    <span className="divider-dot">|</span>
                    <button type="button" className="link" onClick={() => alert('비밀번호 찾기 기능 준비 중입니다.')}>비밀번호찾기</button>
                    <span className="divider-dot">|</span>
                    <button type="button" className="link strong" onClick={() => navigate('/signupStep1')}>회원가입</button>
                </div>
                <div className="join-promo">
                    <strong>아직도 회원이 아니세요?</strong><br />
                    <span>지금 <img src={process.env.PUBLIC_URL + "/images/icons/logo_black.png"} alt="nicchia" style={{ width: 54, height: 'auto', objectFit: 'contain', display: 'inline-block' }} />의 회원이 되어 다양한 서비스를 이용해 보세요.</span>
                </div>
            </main>
        </div>
    );
}

export default Login;
