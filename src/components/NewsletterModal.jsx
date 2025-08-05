import React from 'react';
import './styles/NewsletterModal.scss';

const NewsletterModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <>
      <div className="newsletter-modal-overlay" onClick={onClose}>
        <div className="newsletter-modal" onClick={(e) => e.stopPropagation()}>
          <button className="newsletter-modal-close" onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <div className="newsletter-modal-content">
            <p>뉴스레터를 구독해 주셔서 감사합니다.</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default NewsletterModal; 