import React from 'react'
import {Link} from 'react-router-dom';

import './styles/SitemapOverlay.scss';

const SitemapOverlay = ({ open, onClose }) => {
  return (
    <>
        <div className={`sitemap-backdrop${open ? ' show' : ''}`} onClick={onClose}></div>
        <div className={`sitemap-overlay${open ? ' show' : ''}`}>
            <div className="sitemap-inner">
                <div className="sitemap-columns">
                    <div>
                        <h2><Link to="/">Living Mood</Link></h2>
                        <ul>
                            <li><Link to="/">Table Objects</Link></li>
                            <li><Link to="/">Fabric & Soft</Link></li>
                            <li><Link to="/">Storage & Tray</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h2><Link to="/">Scent & Light</Link></h2>
                        <ul>
                            <li><Link to="/">Candle & Diffuser</Link></li>
                            <li><Link to="/">Lighting Object</Link></li>
                            <li><Link to="/">Incense & Burner</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h2><a to="/">Art & Accent</a></h2>
                        <ul>
                            <li><Link to="/">Wall & Frame</Link></li>
                            <li><Link to="/">Ceramic & Sculpture</Link></li>
                            <li><Link to="/">Seasonal Object</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h2><Link to="/aboutnicchia">About us</Link></h2>
                    </div>
                </div>
            </div>
        </div>
    </>
  )
}

export default SitemapOverlay