import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PassPreviewCard from '../components/PassPreviewCard';
import { useAuth } from '../context/AuthContext';
import { fetchCategoriesApi } from '../services/api';
import { FALLBACK_CATEGORIES, TRANSIT_PHOTOS, formatINR } from '../data/fallbackData';

const BENEFITS = [
  {
    icon: '⚡',
    title: 'Instant QR Bus Pass',
    description:
      'Skip Majestic and Shanthinagar counter queues. Your QR-verified pass activates immediately after UPI checkout.'
  },
  {
    icon: '📱',
    title: 'UPI & Cashless Renewal',
    description:
      'Pay via GPay, PhonePe, BHIM UPI, RuPay/Visa cards, or NetBanking with instant GST-ready digital receipts.'
  },
  {
    icon: '🎓',
    title: 'College & Senior Concessions',
    description:
      '50% student subsidy for RVCE, BMSCE, PES, Christ & BU students, plus 60% concession for Bengaluru senior citizens.'
  },
  {
    icon: '🚌',
    title: 'IT & Airport Bus Corridors',
    description:
      'Ride across 500D Outer Ring Road, 335E Whitefield ITPL, Electronic City, Manyata Tech Park, and KIA-7A Vayu Vajra.'
  }
];

const HOW_IT_WORKS = [
  {
    step: '1',
    title: 'Choose Bus Pass Plan',
    description:
      'Pick Student, General Commuter, Senior Citizen, or Express AC Corridor with Monthly, Quarterly, or Annual validity.'
  },
  {
    step: '2',
    title: 'Select Route & Upload ID',
    description:
      'Choose your Bengaluru TTMC or IT corridor, select your college/ID proof, and upload your photo and Aadhaar.'
  },
  {
    step: '3',
    title: 'Pay via UPI or Card',
    description:
      'Verify your transparent INR (₹) fare summary and complete instant checkout using UPI, Card, or NetBanking.'
  },
  {
    step: '4',
    title: 'Board Any Bengaluru Bus',
    description:
      'Show your QR-Verified Smart Bus Pass to the conductor on Ordinary, Electric, or AC Volvo Vajra buses.'
  }
];

/**
 * Home Page (Landing Page - default route '/').
 * Tailored 100% for Bengaluru public bus commuters with authentic BMTC bus imagery.
 */
export default function HomePage() {
  const { user } = useAuth();
  const [categories, setCategories] = useState(FALLBACK_CATEGORIES);

  useEffect(() => {
    let mounted = true;
    fetchCategoriesApi()
      .then((data) => {
        if (mounted && Array.isArray(data) && data.length > 0) {
          setCategories(data);
        }
      })
      .catch(() => {
        // Keep Bengaluru fallback categories when Spring Boot is offline
      });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="page-enter">
      {/* 1. HERO BANNER WITH AUTHENTIC BENGALURU BMTC VAYU VAJRA BUS */}
      <section className="hero-section">
        <img
          src={TRANSIT_PHOTOS.heroBus}
          alt="Bengaluru BMTC Vayu Vajra AC Volvo city bus in service"
          className="hero-bg-image"
        />
        <div className="hero-overlay" />

        <div className="container hero-grid">
          <div>
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span className="hero-badge !mb-0">
                ✓ Powered by Digital India Transit Initiative
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-300/45 bg-orange-500/20 px-3.5 py-1.5 text-xs font-bold text-orange-200">
                QR-Verified Smart Pass • Bengaluru
              </span>
            </div>

            <h1 className="hero-title">
              Bengaluru&apos;s Smart City &amp; Suburban Bus Pass, Instant &amp; Paperless.
            </h1>
            <p className="hero-subtitle">
              Apply online in under 3 minutes for Ordinary, Electric, and AC Volvo Vajra buses
              connecting Majestic, Whitefield ITPL, Outer Ring Road, Electronic City, and KIAL Airport.
            </p>
            <div className="hero-actions">
              <Link
                to="/apply-pay"
                className="group/btn inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-orange-500/30 transition-all duration-300 hover:from-orange-600 hover:to-orange-700 hover:shadow-xl hover:shadow-orange-500/45 active:scale-[0.98]"
              >
                <span>Apply for Pass</span>
                <span className="inline-block transition-transform duration-300 group-hover/btn:translate-x-1">
                  →
                </span>
              </Link>
              <Link to="/category" className="btn btn-ghost-light btn-lg">
                Explore Bengaluru Plans
              </Link>
            </div>
          </div>

          <div>
            <PassPreviewCard
              holderName={user ? user.fullName : 'Aarav Sharma'}
              photoUrl={user ? user.profilePhotoUrl : undefined}
              categoryName="General Commuter Pass"
              routeZone="Outer Ring Road (500D) & Whitefield (335E)"
              validUntil="2027-02-28"
              status="ACTIVE"
            />
          </div>
        </div>
      </section>

      {/* 2. QUICK STATS RIBBON */}
      <section className="container">
        <div className="stats-ribbon">
          <div className="card stat-card">
            <div className="stat-value">1.8L+</div>
            <div className="stat-label">Active Bengaluru Bus Passes</div>
          </div>
          <div className="card stat-card">
            <div className="stat-value">65+</div>
            <div className="stat-label">TTMC &amp; Express Corridors</div>
          </div>
          <div className="card stat-card">
            <div className="stat-value">99.9%</div>
            <div className="stat-label">Instant QR Verification</div>
          </div>
          <div className="card stat-card">
            <div className="stat-value">&lt; 3 Min</div>
            <div className="stat-label">Paperless Pass Issuance</div>
          </div>
        </div>
      </section>

      {/* 3. KEY BENEFITS SECTION (UNIFORM CARD HEIGHTS) */}
      <section className="section">
        <div className="container">
          <div className="section-header centered">
            <span className="section-eyebrow">Why Digital E-Bus Pass</span>
            <h2 className="section-title">Engineered for Daily Bengaluru Bus Commuters</h2>
            <p className="section-subtitle">
              Built for students, tech-park professionals, and senior citizens traveling across
              Bengaluru&apos;s city and suburban bus corridors every day.
            </p>
          </div>

          <div className="grid-4">
            {BENEFITS.map((item) => (
              <div key={item.title} className="card card-hover feature-card flex h-full flex-col">
                <div className="feature-icon">{item.icon}</div>
                <h3 style={{ fontSize: '1.12rem', marginBottom: '10px' }}>{item.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.93rem' }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS STEPS */}
      <section className="section section-muted">
        <div className="container">
          <div className="section-header centered">
            <span className="section-eyebrow">Simple 4-Step Flow</span>
            <h2 className="section-title">From Online Application to Boarding in Minutes</h2>
            <p className="section-subtitle">
              No depot counter stamps or paper passbooks needed. Verify once and renew via UPI.
            </p>
          </div>

          <div className="grid-4">
            {HOW_IT_WORKS.map((item) => (
              <div key={item.step} className="card feature-card flex h-full flex-col">
                <div className="step-number">{item.step}</div>
                <h3 style={{ fontSize: '1.08rem', marginBottom: '8px' }}>{item.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE BENGALURU BUS PASS PREVIEW CARDS */}
      <section className="section">
        <div className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: '16px',
              marginBottom: '36px'
            }}
          >
            <div>
              <span className="section-eyebrow">Pass Categories</span>
              <h2 className="section-title" style={{ marginBottom: 0 }}>
                Popular Bengaluru City Bus Pass Plans
              </h2>
            </div>
            <Link to="/category" className="btn btn-secondary">
              Compare All Plans →
            </Link>
          </div>

          <div className="grid-4">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="group card flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:border-orange-400"
              >
                <div className="relative h-44 shrink-0 overflow-hidden">
                  <img
                    src={cat.imageUrl}
                    alt={cat.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="category-img-overlay" />
                  {cat.badgeText && (
                    <span
                      className={`category-badge ${
                        cat.badgeText.includes('Popular') || cat.badgeText.includes('Executive')
                          ? 'category-badge-accent'
                          : ''
                      }`}
                    >
                      {cat.badgeText}
                    </span>
                  )}
                </div>

                <div className="category-body" style={{ padding: '20px' }}>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: '6px' }}>{cat.name}</h3>
                  <p
                    style={{
                      color: 'var(--text-secondary)',
                      fontSize: '0.88rem',
                      marginBottom: '16px',
                      flex: 1
                    }}
                  >
                    {cat.tagline}
                  </p>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      paddingTop: '14px',
                      borderTop: '1px solid var(--border-color)'
                    }}
                  >
                    <div>
                      <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block' }}>
                        Starting at
                      </span>
                      <strong style={{ fontSize: '1.2rem', color: 'var(--brand-primary)' }}>
                        {formatINR(cat.monthlyPrice)}/mo
                      </strong>
                    </div>
                    <Link
                      to={`/apply-pay?categoryId=${cat.id}`}
                      className="group/btn inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-3.5 py-2 text-xs font-semibold text-white shadow-md transition-all duration-300 hover:from-orange-600 hover:to-orange-700 hover:shadow-lg hover:shadow-orange-500/35 active:scale-[0.98]"
                    >
                      <span>Apply</span>
                      <span className="inline-block transition-transform duration-300 group-hover/btn:translate-x-1">
                        →
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
