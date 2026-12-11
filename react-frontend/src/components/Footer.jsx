import React from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';

/**
 * Corporate Footer for Digital E-Bus Pass — Bengaluru Public Bus Transit Portal.
 */
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand-link" style={{ marginBottom: '14px' }}>
              <Logo size={38} />
              <div className="brand-text">
                <span className="brand-name">Digital E-Bus Pass</span>
                <span className="brand-tagline">Bengaluru Smart Bus Transit Portal</span>
              </div>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', maxWidth: '350px' }}>
              Modernizing Bengaluru city and suburban bus travel with instant QR smart passes,
              UPI cashless renewals, and Aadhaar-verified concessions across Ordinary, Electric, and
              Vajra AC Volvo bus routes.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-3 py-1 text-xs font-semibold text-teal-700 dark:text-teal-300">
              <span>✓</span>
              <span>Powered by Digital India Transit Initiative</span>
            </div>
          </div>

          <div>
            <div className="footer-heading">Navigation</div>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About &amp; Hubs</Link></li>
              <li><Link to="/category">Pass Categories</Link></li>
              <li><Link to="/apply-pay">Apply &amp; Pay</Link></li>
            </ul>
          </div>

          <div>
            <div className="footer-heading">Commuter Care</div>
            <ul className="footer-links">
              <li><Link to="/feedback">Commuter Reviews</Link></li>
              <li><Link to="/contact">Contact Support</Link></li>
              <li><Link to="/login">Commuter Login</Link></li>
              <li><Link to="/admin/users">Admin / DB Records</Link></li>
            </ul>
          </div>

          <div>
            <div className="footer-heading">Bengaluru Bus Helpline</div>
            <ul className="footer-links">
              <li style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                Toll-Free: 1800-425-7890
              </li>
              <li style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                support@digitalebuspass.gov.in
              </li>
              <li style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: '1.5' }}>
                BMTC Shanthinagar Bus Station Complex, KH Road, Shanthinagar, Bengaluru, Karnataka 560027
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; 2026 Digital E-Bus Pass Transit Authority. All rights reserved.</span>
          <span className="inline-flex items-center gap-2 font-medium text-teal-700 dark:text-teal-300">
            ● QR-Verified Smart Bus Pass Network • Bengaluru
          </span>
        </div>
      </div>
    </footer>
  );
}
