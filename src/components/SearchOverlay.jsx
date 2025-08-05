import React from 'react'

import './styles/SearchOverlay.scss';

const SearchOverlay = ({open, onClose}) => {
    return (
        <>
            <div className={`search-overlay ${open ? "show" : ""}`}>
                <div className="search-modal-inner" onClick={e => e.stopPropagation()}>
                    <input type="text" className='search-input' placeholder='검색어를 입력해주세요.' />
                    <span className='search-modal-icon'><img src={process.env.PUBLIC_URL + "images/icons/search_dark.png"} alt="검색 버튼" /></span>
                </div>
            </div>
            <div className={`search-backdrop ${open ? "show" : ""}`} onClick={onClose}  ></div>
        </>
    )
}

export default SearchOverlay