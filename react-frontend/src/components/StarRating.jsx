import React from 'react';

/**
 * Interactive Star Rating Component (1 to 5 stars).
 * Supports both readOnly display (on review cards) and interactive selection (on Feedback form).
 */
export default function StarRating({ rating, onChange, readOnly = false }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }} role="group" aria-label="Star rating">
      {[1, 2, 3, 4, 5].map((star) => {
        const isFilled = star <= rating;
        if (readOnly) {
          return (
            <span
              key={star}
              style={{
                color: isFilled ? '#f59e0b' : 'var(--border-strong)',
                fontSize: '1.15rem'
              }}
            >
              ★
            </span>
          );
        }
        return (
          <button
            key={star}
            type="button"
            className={`star-btn ${isFilled ? 'filled' : ''}`}
            onClick={() => onChange && onChange(star)}
            aria-label={`Rate ${star} out of 5 stars`}
          >
            ★
          </button>
        );
      })}
    </div>
  );
}
