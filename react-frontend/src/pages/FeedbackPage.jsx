import React, { useEffect, useMemo, useState } from 'react';
import StarRating from '../components/StarRating';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { fetchFeedbackApi, submitFeedbackApi } from '../services/api';
import { FALLBACK_FEEDBACK } from '../data/fallbackData';

/**
 * Feedback Page ('/feedback').
 * Displays Bengaluru commuter reviews (Indiranagar, Jayanagar, Koramangala,
 * Rajajinagar, BTM Layout, Hebbal & routes 500D, 335E, KIA-7A, 201R) and saves
 * new ratings to MySQL with instant toast confirmation.
 */
export default function FeedbackPage() {
  const { user } = useAuth();
  const { showToast } = useToast();

  const [reviews, setReviews] = useState(FALLBACK_FEEDBACK);
  const [formData, setFormData] = useState({
    reviewerName: user?.fullName || '',
    reviewerRole: 'Daily Commuter, Indiranagar • Route 500D',
    passType: 'General Commuter Pass',
    rating: 5,
    comment: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  useEffect(() => {
    fetchFeedbackApi()
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setReviews(data);
        }
      })
      .catch(() => {
        // Keep Bengaluru commuter sample reviews if Spring Boot is offline
      });
  }, []);

  const averageRating = useMemo(() => {
    if (reviews.length === 0) return '0.0';
    const sum = reviews.reduce((acc, item) => acc + Number(item.rating || 0), 0);
    return (sum / reviews.length).toFixed(1);
  }, [reviews]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatusMessage(null);

    try {
      const savedReview = await submitFeedbackApi({
        userId: user?.id || null,
        ...formData
      });
      setReviews((prev) => [savedReview, ...prev]);
      setFormData((prev) => ({ ...prev, comment: '', rating: 5 }));
      const msg = 'Dhanyavaad! Your Bengaluru bus pass review has been saved to MySQL.';
      setStatusMessage({ type: 'success', text: msg });
      showToast(msg, 'success', 'Review Published');
    } catch (error) {
      setStatusMessage({ type: 'error', text: error.message });
      showToast(error.message, 'error', 'Submission Failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-enter">
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow">Bengaluru Commuter Voices</span>
          <h1>Service Ratings &amp; Passenger Feedback</h1>
          <p>
            Read verified reviews from students, IT corridor commuters, and senior citizens across
            Indiranagar, Jayanagar, Koramangala, Rajajinagar, BTM Layout, and Hebbal.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container apply-layout">
          {/* LEFT: RECENT REVIEWS LIST */}
          <div>
            <div
              className="card"
              style={{
                padding: '22px 26px',
                marginBottom: '22px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '16px'
              }}
            >
              <div>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 700 }}>
                  OVERALL PASSENGER RATING
                </span>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
                  <strong style={{ fontSize: '2.2rem', color: 'var(--brand-primary)' }}>
                    {averageRating}
                  </strong>
                  <span style={{ color: 'var(--text-secondary)' }}>/ 5.0 ({reviews.length} reviews)</span>
                </div>
              </div>
              <StarRating rating={Math.round(Number(averageRating))} readOnly />
            </div>

            <div style={{ display: 'grid', gap: '18px' }}>
              {reviews.map((item) => (
                <article
                  key={item.id}
                  className="card review-card transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-orange-400"
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: '12px',
                      flexWrap: 'wrap',
                      marginBottom: '10px'
                    }}
                  >
                    <div>
                      <h3 style={{ fontSize: '1.08rem' }}>{item.reviewerName}</h3>
                      <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                        {item.reviewerRole} • {item.passType}
                      </span>
                    </div>
                    <StarRating rating={item.rating} readOnly />
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                    “{item.comment}”
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* RIGHT: SUBMIT NEW FEEDBACK FORM */}
          <aside className="card summary-sticky">
            <h2 style={{ fontSize: '1.3rem', marginBottom: '6px' }}>Share Your Feedback</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '20px' }}>
              Tell our Bengaluru transit operations team how your QR bus pass and route experience went.
            </p>

            {statusMessage && (
              <div className={`alert ${statusMessage.type === 'success' ? 'alert-success' : 'alert-error'}`}>
                {statusMessage.text}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Your Star Rating *</label>
                <StarRating
                  rating={formData.rating}
                  onChange={(newRating) => setFormData((prev) => ({ ...prev, rating: newRating }))}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="reviewerName">Your Name *</label>
                <input
                  id="reviewerName"
                  className="form-input"
                  value={formData.reviewerName}
                  onChange={(e) => setFormData((prev) => ({ ...prev, reviewerName: e.target.value }))}
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="reviewerRole">Locality / Route / College</label>
                <input
                  id="reviewerRole"
                  className="form-input"
                  value={formData.reviewerRole}
                  onChange={(e) => setFormData((prev) => ({ ...prev, reviewerRole: e.target.value }))}
                  placeholder="e.g., PES University, Banashankari • Route 201R"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="passType">Bus Pass Category Used *</label>
                <select
                  id="passType"
                  className="form-select"
                  value={formData.passType}
                  onChange={(e) => setFormData((prev) => ({ ...prev, passType: e.target.value }))}
                >
                  <option value="Student Smart Pass">Student Smart Pass</option>
                  <option value="General Commuter Pass">General Commuter Pass</option>
                  <option value="Senior Citizen Pass">Senior Citizen Pass</option>
                  <option value="Express AC Corridor Pass">Express AC Corridor Pass</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="comment">Your Review *</label>
                <textarea
                  id="comment"
                  className="form-textarea"
                  value={formData.comment}
                  onChange={(e) => setFormData((prev) => ({ ...prev, comment: e.target.value }))}
                  placeholder="Share your experience on 500D, 335E, KIA-7A, or campus buses..."
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={submitting}>
                {submitting ? 'Submitting Review...' : 'Submit Feedback'}
              </button>
            </form>
          </aside>
        </div>
      </section>
    </div>
  );
}
