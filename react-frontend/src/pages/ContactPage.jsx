import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { submitContactApi } from '../services/api';
import { TRANSIT_PHOTOS } from '../data/fallbackData';

const FAQS = [
  {
    q: 'How fast does my Digital E-Bus Pass activate after UPI or Card payment?',
    a: 'Activation is instant. Right after checkout, your KA-BLR Pass Number and QR-Verified Smart Pass appear on screen and can be scanned by conductors across all Bengaluru buses.'
  },
  {
    q: 'Which Bengaluru colleges are eligible for the 50% Student Smart Pass (₹350/mo)?',
    a: 'Students from RV College of Engineering, BMSCE, PES University, Christ University, Bangalore University, St. Joseph’s University, and all recognized schools/colleges in Karnataka can apply with College ID + Aadhaar.'
  },
  {
    q: 'Does the Express AC Corridor Pass cover 500D, 335E, and KIA-7A Vayu Vajra Airport buses?',
    a: 'Yes! The Express AC Corridor Pass (₹2,100/mo) covers AC Volvo Vajra buses across Manyata Tech Park, Electronic City, Whitefield ITPL, Outer Ring Road, Bagmane Tech Park, and KIAL Vayu Vajra airport shuttles.'
  }
];

/**
 * Contact Us Page ('/contact').
 * Uses authentic Bengaluru Headquarters:
 * BMTC Shanthinagar Bus Station Complex, KH Road, Shanthinagar, Bengaluru, Karnataka 560027.
 */
export default function ContactPage() {
  const { user } = useAuth();
  const { showToast } = useToast();

  const [formData, setFormData] = useState({
    fullName: user?.fullName || '',
    email: user?.email || '',
    topic: 'Pass Application & Billing',
    subject: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [ticketResult, setTicketResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');
    setTicketResult(null);

    try {
      const response = await submitContactApi(formData);
      setTicketResult(response);
      setFormData((prev) => ({ ...prev, subject: '', message: '' }));
      showToast(
        `Ticket ${response.ticketNumber} created. Reply will be sent to ${response.email}.`,
        'success',
        'Support Inquiry Saved'
      );
    } catch (error) {
      setErrorMsg(error.message);
      showToast(error.message, 'error', 'Unable to Submit');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-enter">
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow">24/7 Bengaluru Commuter Care</span>
          <h1>Contact Digital E-Bus Pass Support</h1>
          <p>
            Questions about Aadhaar verification, TTMC counters, college concessions, AC Volvo route
            coverage, or UPI billing? Reach our Shanthinagar transit support desk directly.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container apply-layout">
          {/* LEFT: CONTACT SUPPORT FORM */}
          <div className="card" style={{ padding: '30px' }}>
            <h2 style={{ fontSize: '1.35rem', marginBottom: '6px' }}>Send Us a Message</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '22px' }}>
              Every inquiry creates a tracked support ticket stored in MySQL.
            </p>

            {ticketResult && (
              <div className="alert alert-success">
                <strong>Ticket Created ({ticketResult.ticketNumber})!</strong> Our Shanthinagar
                support desk will reply to <strong>{ticketResult.email}</strong> within 4 business hours.
              </div>
            )}

            {errorMsg && <div className="alert alert-error">{errorMsg}</div>}

            <form onSubmit={handleSubmit}>
              <div className="grid-2" style={{ gap: '16px' }}>
                <div className="form-group">
                  <label className="form-label" htmlFor="contactName">Full Name *</label>
                  <input
                    id="contactName"
                    className="form-input"
                    value={formData.fullName}
                    onChange={(e) => setFormData((prev) => ({ ...prev, fullName: e.target.value }))}
                    placeholder="Your full name"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="contactEmail">Email Address *</label>
                  <input
                    id="contactEmail"
                    type="email"
                    className="form-input"
                    value={formData.email}
                    onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="aarav.sharma@gmail.com"
                    required
                  />
                </div>
              </div>

              <div className="grid-2" style={{ gap: '16px' }}>
                <div className="form-group">
                  <label className="form-label" htmlFor="contactTopic">Topic *</label>
                  <select
                    id="contactTopic"
                    className="form-select"
                    value={formData.topic}
                    onChange={(e) => setFormData((prev) => ({ ...prev, topic: e.target.value }))}
                  >
                    <option value="Pass Application & Billing">Pass Application &amp; UPI Billing</option>
                    <option value="Student / Senior Verification">Student / Senior Aadhaar Verification</option>
                    <option value="Route Coverage">Route Coverage (500D / 335E / KIA-7A / 201R)</option>
                    <option value="Technical Issue">QR Pass / Technical Issue</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="contactSubject">Subject *</label>
                  <input
                    id="contactSubject"
                    className="form-input"
                    value={formData.subject}
                    onChange={(e) => setFormData((prev) => ({ ...prev, subject: e.target.value }))}
                    placeholder="Brief summary of your question"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contactMessage">Message *</label>
                <textarea
                  id="contactMessage"
                  className="form-textarea"
                  value={formData.message}
                  onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                  placeholder="Include your pass number, TTMC hub, or route number (e.g., 500D, 335E, KIA-7A)..."
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary btn-lg" disabled={submitting}>
                {submitting ? 'Sending Message...' : 'Submit Support Inquiry'}
              </button>
            </form>
          </div>

          {/* RIGHT: BENGALURU HQ INFO, OFFICE HOURS & PHOTO */}
          <aside style={{ display: 'grid', gap: '22px' }}>
            <div className="card" style={{ overflow: 'hidden' }}>
              <img
                src={TRANSIT_PHOTOS.operationsTeam}
                alt="Digital E-Bus Pass Bengaluru commuter care and operations desk"
                style={{ width: '100%', height: '200px', objectFit: 'cover' }}
              />
              <div style={{ padding: '24px' }}>
                <h3 style={{ fontSize: '1.15rem', marginBottom: '14px' }}>
                  Bengaluru Headquarters &amp; Helpline
                </h3>
                <div style={{ display: 'grid', gap: '12px', fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                  <div>
                    <strong style={{ color: 'var(--text-primary)', display: 'block' }}>24/7 Toll-Free Helpline</strong>
                    1800-425-7890
                  </div>
                  <div>
                    <strong style={{ color: 'var(--text-primary)', display: 'block' }}>Official Support Email</strong>
                    support@digitalebuspass.gov.in
                  </div>
                  <div>
                    <strong style={{ color: 'var(--text-primary)', display: 'block' }}>Office Hours</strong>
                    Mon – Sat: 7:00 AM – 9:00 PM IST<br />
                    Sunday: 9:00 AM – 5:00 PM IST
                  </div>
                  <div>
                    <strong style={{ color: 'var(--text-primary)', display: 'block' }}>Headquarters</strong>
                    BMTC Shanthinagar Bus Station Complex, KH Road, Shanthinagar, Bengaluru, Karnataka 560027
                  </div>
                </div>
              </div>
            </div>

            {/* FAQ Accordion */}
            <div className="card" style={{ padding: '24px' }}>
              <h3 style={{ fontSize: '1.15rem', marginBottom: '10px' }}>Frequently Asked Questions</h3>
              {FAQS.map((faq, idx) => (
                <div key={faq.q} className="faq-item">
                  <button
                    type="button"
                    className="faq-question"
                    onClick={() => setOpenFaqIndex(openFaqIndex === idx ? -1 : idx)}
                  >
                    <span>{faq.q}</span>
                    <span>{openFaqIndex === idx ? '−' : '+'}</span>
                  </button>
                  {openFaqIndex === idx && <p className="faq-answer">{faq.a}</p>}
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
