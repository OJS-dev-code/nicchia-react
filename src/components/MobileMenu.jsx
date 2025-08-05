import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './styles/MobileMenu.scss';

const menuData = [
  {
    title: "Living Mood",
    submenu: [
      { label: "Table Objects", to: "/" },
      { label: "Fabric & Soft", to: "/" },
      { label: "Storage & Tray", to: "/" }
    ]
  },
  {
    title: "Scent & Light",
    submenu: [
      { label: "Candle & Diffuser", to: "/" },
      { label: "Lighting Object", to: "/" },
      { label: "Incense & Burner", to: "/" }
    ]
  },
  {
    title: "Art & Accent",
    submenu: [
      { label: "Wall & Frame", to: "/" },
      { label: "Ceramic & Sculpture", to: "/" },
      { label: "Seasonal Object", to: "/" }
    ]
  },
  {
    title: "About us",
    submenu: null
  }
];

const MobileMenu = ({ open, onClose }) => {
  const [openIndexes, setOpenIndexes] = useState([]);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // 메뉴가 닫힐 때 submenu도 모두 닫히도록
  useEffect(() => {
    if (!open) {
      setOpenIndexes([]);
    }
  }, [open]);

  const handleToggle = (idx) => {
    setOpenIndexes((prev) =>
      prev.includes(idx)
        ? prev.filter((i) => i !== idx)
        : [...prev, idx]
    );
  };

  const handleUserClick = async () => {
    if (user) {
      try {
        await logout();
        navigate('/');
        onClose();
      } catch (error) {
        console.error('로그아웃 중 오류가 발생했습니다:', error);
      }
    } else {
      navigate('/login');
      onClose();
    }
  };

  if (!open) return null;

  return (
    <>
      <div className="mobile-menu">
        <div className="mobile-menu-header">
          <div className="user-info" onClick={() => {
            if (!user) {
              navigate('/login');
              onClose();
            }
          }} style={{ cursor: !user ? 'pointer' : 'default' }}>
            <span className="user-icon">
              <img src={process.env.PUBLIC_URL + "/images/icons/icons8-user-circle-48.png"} alt="사용자"/>
            </span>
            <span className="user-text">
              {user ? (
                <>
                  {user.displayName || user.email}님, 환영합니다!
                </>
              ) : (
                <>
                  비회원님,<br/>
                  로그인 하시면 더욱 풍성한 혜택이 기다리고 있습니다!
                </>
              )}
            </span>
          </div>
          <button className="mobile-close-btn" onClick={onClose}>
            <img src={process.env.PUBLIC_URL + "/images/icons/xmark_big.png"} alt="닫기" className="close-icon"/>
          </button>
        </div>
        <div className="mobile-menu-nav">
          {menuData.map((menu, idx) => (
            <div key={idx} className="mobile-menu-item">
              <div className="mobile-menu-title" onClick={() => handleToggle(idx)}>
                <span>{menu.title}</span>
                {menu.submenu && (
                  <span className={`mobile-menu-arrow ${openIndexes.includes(idx) ? 'open' : ''}`}>
                    <img 
                      src={process.env.PUBLIC_URL + "/images/icons/plus_mark.png"} 
                      alt="메뉴 확장" 
                      className="plus-icon"
                    />
                  </span>
                )}
              </div>
              {menu.submenu && (
                <div className={`mobile-submenu ${openIndexes.includes(idx) ? 'open' : ''}`}>
                  {menu.submenu.map((submenu, subIdx) => (
                    <Link key={subIdx} to={submenu.to} className="mobile-submenu-item" onClick={onClose}>
                      {submenu.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="mobile-menu-footer">
          <button
            className="cart-link"
            onClick={() => {
              if (!user) {
                alert('로그인 먼저 해주세요.');
              } else {
                navigate('/cart');
                onClose();
              }
            }}
            style={{background: 'none', border: 'none', padding: 0, margin: 0, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', color: 'inherit', textDecoration: 'none'}}
            aria-label="장바구니로 이동"
          >
            <img src={process.env.PUBLIC_URL + "/images/icons/cart_dark.png"} alt="장바구니" className="footer-icon" />
            장바구니
          </button>
          <span className="footer-divider"></span>
          <Link to="/" className="mypage-link">
            <img src={process.env.PUBLIC_URL + "/images/icons/user_dark.png"} alt="MyPage" className="footer-icon" />
            MyPage
          </Link>
        </div>
      </div>
      <div className="mobile-menu-backdrop" onClick={onClose}></div>
    </>
  );
};

export default MobileMenu;