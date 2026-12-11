import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchCategoriesApi } from '../services/api';
import { FALLBACK_CATEGORIES, formatINR } from '../data/fallbackData';

/**
 * Category Page ('/category').
 * Displays Bengaluru BMTC bus pass categories with INR (₹) pricing,
 * animated pill Duration Toggle Tabs, and uniform card layouts.
 */
export default function CategoryPage() {
  const [categories, setCategories] = useState(FALLBACK_CATEGORIES);
  const [selectedDuration, setSelectedDuration] = useState('MONTHLY');
  const [loading, setLoading] = useState(true);
  const [isLiveSynced, setIsLiveSynced] = useState(false);

  useEffect(() => {
    let mounted = true;
    fetchCategoriesApi()
      .then((data) => {
        if (mounted && Array.isArray(data) && data.length > 0) {
          setCategories(data);
          setIsLiveSynced(true);
        }
      })
      .catch(() => {
        if (mounted) {
          setIsLiveSynced(false);
        }
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  const getHighlightedPrice = (cat) => {
    if (selectedDuration === 'QUARTERLY') return formatINR(cat.quarterlyPrice);
    if (selectedDuration === 'ANNUAL') return formatINR(cat.annualPrice);
    return formatINR(cat.monthlyPrice);
  };

  return (
    <div className="page-enter">
      <section className="page-banner">
        <div className="container">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <span className="section-eyebrow !mb-0">Bengaluru Bus Pass Categories &amp; INR Fares</span>

            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold shadow-sm ${
                isLiveSynced
                  ? 'border-teal-500/35 bg-teal-500/10 text-teal-700 dark:text-teal-300'
                  : 'border-amber-500/35 bg-amber-500/10 text-amber-700 dark:text-amber-300'
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  isLiveSynced ? 'bg-teal-500' : 'bg-amber-500'
                }`}
              />
              {isLiveSynced
                ? 'Live Synced with MySQL Backend'
                : 'Offline Preview Mode • Standard Bengaluru Fares'}
            </span>
          </div>

          <h1>Choose Your Bengaluru Bus Pass Plan</h1>
          <p>
            Transparent Indian Rupee (₹) pricing across Monthly, Quarterly, and Annual plans—valid
            across Majestic, TTMCs, college feeder routes, IT corridors, and KIAL Vayu Vajra buses.
          </p>

          {/* Smooth Pill Duration Toggle Tabs */}
          <div className="mt-6 inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-slate-200 bg-white/90 p-1.5 shadow-sm dark:border-slate-700 dark:bg-slate-900/90">
            {[
              { key: 'MONTHLY', label: 'Monthly', pill: null },
              { key: 'QUARTERLY', label: 'Quarterly', pill: 'Save 10%' },
              { key: 'ANNUAL', label: 'Annual', pill: 'Best Value' }
            ].map((plan) => {
              const active = selectedDuration === plan.key;
              return (
                <button
                  key={plan.key}
                  type="button"
                  onClick={() => setSelectedDuration(plan.key)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-300 cursor-pointer active:scale-[0.98] ${
                    active
                      ? 'bg-[#0F294A] text-white shadow-md dark:bg-orange-500 dark:text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  <span>{plan.label}</span>
                  {plan.pill && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                        active
                          ? 'bg-orange-500 text-white dark:bg-[#0F294A]'
                          : 'bg-teal-500/15 text-teal-700 dark:text-teal-300'
                      }`}
                    >
                      {plan.pill}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {loading ? (
            <div className="card" style={{ padding: '40px', textAlign: 'center' }}>
              Loading Bengaluru bus pass categories...
            </div>
          ) : (
            <div className="grid-2">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className="group card category-card h-full transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:border-orange-400"
                >
                  <div className="category-img-wrap">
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

                  <div className="category-body">
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        gap: '12px',
                        marginBottom: '8px'
                      }}
                    >
                      <div>
                        <h2 style={{ fontSize: '1.35rem', marginBottom: '4px' }}>{cat.name}</h2>
                        <p style={{ color: 'var(--brand-secondary)', fontWeight: 600, fontSize: '0.9rem' }}>
                          {cat.tagline}
                        </p>
                      </div>
                      <div style={{ textAlign: 'right', flexShrink: 0 }}>
                        <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block' }}>
                          {selectedDuration}
                        </span>
                        <strong style={{ fontSize: '1.6rem', color: 'var(--brand-primary)' }}>
                          {getHighlightedPrice(cat)}
                        </strong>
                      </div>
                    </div>

                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', marginTop: '8px', flex: 1 }}>
                      {cat.description}
                    </p>

                    <div
                      style={{
                        marginTop: '14px',
                        padding: '10px 14px',
                        borderRadius: 'var(--radius-sm)',
                        background: 'var(--bg-surface-muted)',
                        border: '1px solid var(--border-color)',
                        fontSize: '0.86rem'
                      }}
                    >
                      <strong>Eligibility:</strong>{' '}
                      <span style={{ color: 'var(--text-secondary)' }}>{cat.eligibility}</span>
                    </div>

                    {/* Full 3-Tier INR Price Comparison */}
                    <div className="price-grid">
                      <div>
                        <span className="price-tier-label">Monthly</span>
                        <span className="price-tier-value">{formatINR(cat.monthlyPrice)}</span>
                      </div>
                      <div>
                        <span className="price-tier-label">Quarterly</span>
                        <span className="price-tier-value">{formatINR(cat.quarterlyPrice)}</span>
                      </div>
                      <div>
                        <span className="price-tier-label">Annual</span>
                        <span className="price-tier-value">{formatINR(cat.annualPrice)}</span>
                      </div>
                    </div>

                    <Link
                      to={`/apply-pay?categoryId=${cat.id}&duration=${selectedDuration}`}
                      className="group/btn mt-auto inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-5 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:from-orange-600 hover:to-orange-700 hover:shadow-lg hover:shadow-orange-500/35 active:scale-[0.98]"
                    >
                      <span>Apply for {cat.name}</span>
                      <span className="inline-block transition-transform duration-300 group-hover/btn:translate-x-1">
                        →
                      </span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
