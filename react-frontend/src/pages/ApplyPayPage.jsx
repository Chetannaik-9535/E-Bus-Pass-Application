import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import PassPreviewCard from '../components/PassPreviewCard';
import DigitalPassFrontBack from '../components/DigitalPassFrontBack';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { fetchCategoriesApi, submitApplicationAndPayApi } from '../services/api';
import {
  BENGALURU_COLLEGES,
  BENGALURU_ROUTE_ZONES,
  FALLBACK_CATEGORIES,
  TRANSIT_PHOTOS,
  formatINR
} from '../data/fallbackData';

const BENGALURU_COMPANIES = [
  'Manyata Tech Park (Hebbal)',
  'Electronic City Phase 1 & 2',
  'Whitefield / ITPL',
  'Outer Ring Road (Bellandur – Marathahalli)',
  'Bagmane Tech Park (CV Raman Nagar)',
  'Self-Employed / Independent Commuter'
];

/**
 * Generates an offline fallback pass record when Spring Boot is offline,
 * ensuring the simulated free payment still activates and saves locally.
 */
function buildLocalPassRecord(payload, selectedCategory, fare) {
  const today = new Date();
  const expiry = new Date(today);
  if (payload.planDuration === 'QUARTERLY') {
    expiry.setMonth(expiry.getMonth() + 3);
  } else if (payload.planDuration === 'ANNUAL') {
    expiry.setFullYear(expiry.getFullYear() + 1);
  } else {
    expiry.setMonth(expiry.getMonth() + 1);
  }
  expiry.setDate(expiry.getDate() - 1);

  const fmt = (d) => d.toISOString().split('T')[0];
  const random6 = () => Math.floor(100000 + Math.random() * 900000);

  return {
    applicationId: Date.now(),
    userId: payload.userId,
    passNumber: `KA-BLR-${today.getFullYear()}-${random6()}`,
    categoryName: selectedCategory?.name || 'General Commuter Pass',
    applicantName: payload.applicantName,
    applicantEmail: payload.applicantEmail,
    applicantPhone: payload.applicantPhone,
    institutionOrCompany: payload.institutionOrCompany,
    routeZone: payload.routeZone,
    planDuration: payload.planDuration,
    idProofType: payload.idProofType,
    idProofNumber: payload.idProofNumber,
    validFrom: fmt(today),
    validUntil: fmt(expiry),
    totalFare: fare,
    status: 'ACTIVE',
    transactionRef: `TXN-FREE-${random6()}`,
    paymentMethod: payload.paymentMethod,
    paymentStatus: 'PAID - DEMO/FREE',
    paidAt: new Date().toISOString(),
    savedLocally: true
  };
}

/**
 * Apply & Pay Page ('/apply-pay').
 * Features 4-step application, 1.5s simulated free payment processing,
 * automatic MySQL + localStorage fallback persistence, and Front & Back QR pass download.
 */
export default function ApplyPayPage() {
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const { showToast } = useToast();

  const [categories, setCategories] = useState(FALLBACK_CATEGORIES);
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    applicantName: user?.fullName || '',
    applicantEmail: user?.email || '',
    applicantPhone: user?.phone || '',
    dateOfBirth: '1999-05-15',
    address: '',
    categoryId: Number(searchParams.get('categoryId')) || 2,
    routeZone: BENGALURU_ROUTE_ZONES[0],
    institutionOrCompany: BENGALURU_COMPANIES[0],
    planDuration: (searchParams.get('duration') || 'MONTHLY').toUpperCase(),
    idProofType: 'Aadhaar Card',
    idProofNumber: '',
    photoFileName: '',
    documentFileName: '',
    paymentMethod: 'UPI',
    cardNumber: '6070 •••• •••• 4821',
    cardExpiry: '08/29',
    upiId: 'aarav.sharma@okicici'
  });

  const [photoPreviewUrl, setPhotoPreviewUrl] = useState(
    user?.profilePhotoUrl || TRANSIT_PHOTOS.teamLeadMan
  );
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [issuedPass, setIssuedPass] = useState(null);

  useEffect(() => {
    fetchCategoriesApi()
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setCategories(data);
        }
      })
      .catch(() => {
        // Keep Bengaluru fallback categories
      });
  }, []);

  const selectedCategory = useMemo(() => {
    return categories.find((c) => Number(c.id) === Number(formData.categoryId)) || categories[0];
  }, [categories, formData.categoryId]);

  const isStudentPass = useMemo(() => {
    return (
      Number(formData.categoryId) === 1 ||
      (selectedCategory?.slug && selectedCategory.slug.includes('student'))
    );
  }, [formData.categoryId, selectedCategory]);

  // Switch default institution/company value cleanly when changing between Student & other passes
  useEffect(() => {
    if (isStudentPass && !BENGALURU_COLLEGES.includes(formData.institutionOrCompany)) {
      setFormData((prev) => ({ ...prev, institutionOrCompany: BENGALURU_COLLEGES[0] }));
    } else if (!isStudentPass && BENGALURU_COLLEGES.includes(formData.institutionOrCompany)) {
      setFormData((prev) => ({ ...prev, institutionOrCompany: BENGALURU_COMPANIES[0] }));
    }
  }, [isStudentPass, formData.institutionOrCompany]);

  const currentFare = useMemo(() => {
    if (!selectedCategory) return 0;
    if (formData.planDuration === 'QUARTERLY') return Number(selectedCategory.quarterlyPrice);
    if (formData.planDuration === 'ANNUAL') return Number(selectedCategory.annualPrice);
    return Number(selectedCategory.monthlyPrice);
  }, [selectedCategory, formData.planDuration]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrorMsg('');
  };

  // Convert uploaded photo to Data URL so html2canvas renders it in PNG & PDF exports
  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFormData((prev) => ({ ...prev, photoFileName: file.name }));
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoPreviewUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDocumentUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFormData((prev) => ({ ...prev, documentFileName: file.name }));
  };

  const handleNextStep = () => {
    setErrorMsg('');
    if (step === 1) {
      if (
        !formData.applicantName.trim() ||
        !formData.applicantEmail.trim() ||
        !formData.applicantPhone.trim() ||
        !formData.dateOfBirth ||
        !formData.address.trim()
      ) {
        const msg = 'Please complete all commuter contact and Bengaluru address fields before continuing.';
        setErrorMsg(msg);
        showToast(msg, 'error', 'Missing Details');
        return;
      }
    }
    if (step === 3 && !formData.idProofNumber.trim()) {
      const msg = 'Please enter your Aadhaar or Government/College ID reference number.';
      setErrorMsg(msg);
      showToast(msg, 'error', 'ID Verification Required');
      return;
    }
    setStep((prev) => Math.min(4, prev + 1));
  };

  /**
   * Simulates a 1.5-second payment confirmation spinner, marks payment as
   * SUCCESS (PAID - DEMO/FREE), saves to MySQL (with localStorage fallback),
   * and displays the Front & Back Digital E-Bus Pass.
   */
  const handleCheckoutSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');

    const payload = {
      userId: user?.id || null,
      categoryId: Number(formData.categoryId),
      applicantName: formData.applicantName,
      applicantEmail: formData.applicantEmail,
      applicantPhone: formData.applicantPhone,
      dateOfBirth: formData.dateOfBirth,
      address: formData.address,
      institutionOrCompany: formData.institutionOrCompany,
      routeZone: formData.routeZone,
      planDuration: formData.planDuration,
      idProofType: formData.idProofType,
      idProofNumber: formData.idProofNumber,
      photoFileName: formData.photoFileName || 'commuter_photo.jpg',
      documentFileName: formData.documentFileName || 'aadhaar_id_proof.pdf',
      paymentMethod: formData.paymentMethod
    };

    try {
      // Brief 1.5-second simulated payment processing spinner
      await new Promise((resolve) => setTimeout(resolve, 1500));

      let response;
      try {
        response = await submitApplicationAndPayApi(payload);
        showToast(
          `Pass ${response.passNumber} activated & saved to MySQL (${response.paymentStatus}).`,
          'success',
          'Payment Confirmed'
        );
      } catch (apiError) {
        if (!apiError.isNetworkError) {
          throw apiError;
        }
        // Graceful localStorage fallback when Spring Boot backend is offline
        response = buildLocalPassRecord(payload, selectedCategory, currentFare);
        const existingPasses = JSON.parse(localStorage.getItem('ebus_passes_local') || '[]');
        localStorage.setItem('ebus_passes_local', JSON.stringify([response, ...existingPasses]));
        showToast(
          `Pass ${response.passNumber} activated in offline demo mode (saved locally).`,
          'info',
          'Demo Payment Success'
        );
      }

      setIssuedPass(response);
    } catch (error) {
      setErrorMsg(error.message);
      showToast(error.message, 'error', 'Checkout Error');
    } finally {
      setSubmitting(false);
    }
  };

  if (issuedPass) {
    return (
      <div className="page-enter section">
        <div className="container" style={{ maxWidth: '1080px' }}>
          <div className="alert alert-success flex flex-wrap items-center justify-between gap-3">
            <div>
              <strong>Payment Successful ({issuedPass.paymentStatus || 'PAID - DEMO/FREE'})!</strong>{' '}
              Pass <strong>{issuedPass.passNumber}</strong> • Txn{' '}
              <strong>{issuedPass.transactionRef}</strong> • Amount{' '}
              <strong>{formatINR(issuedPass.totalFare)}</strong>
              {issuedPass.savedLocally && ' (Saved in local demo storage — start Spring Boot for MySQL sync)'}
            </div>
            <Link to="/admin/users" className="text-xs font-bold underline">
              View in Admin / DB Records →
            </Link>
          </div>

          <div className="card" style={{ padding: '32px' }}>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-700">
              <div>
                <span className="section-eyebrow !mb-2">Official Bengaluru Smart E-Bus Pass</span>
                <h1 style={{ fontSize: '1.75rem', margin: 0 }}>
                  Your Digital E-Bus Pass is Active &amp; Ready
                </h1>
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setIssuedPass(null);
                    setStep(1);
                  }}
                >
                  + Apply for Another Pass
                </button>
                <Link to="/" className="btn btn-secondary">
                  Back to Home
                </Link>
              </div>
            </div>

            {/* FRONT & BACK SIDE DIGITAL PASS + PDF/PNG DOWNLOAD */}
            <DigitalPassFrontBack pass={issuedPass} photoUrl={photoPreviewUrl} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-enter">
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow">Bengaluru Bus Pass Issuance</span>
          <h1>Apply &amp; Pay for Your Digital E-Bus Pass</h1>
          <p>
            Complete the 4-step application below to generate your Front &amp; Back QR-verified
            smart pass for Bengaluru Ordinary, Electric, and AC Volvo Vajra bus routes.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="wizard-steps">
            {[
              { id: 1, title: '1. Applicant Info' },
              { id: 2, title: '2. Route & Corridor' },
              { id: 3, title: '3. Aadhaar & Photo' },
              { id: 4, title: '4. Fare & Checkout' }
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => item.id < step && setStep(item.id)}
                className={`wizard-step ${step === item.id ? 'active' : ''} ${
                  step > item.id ? 'done' : ''
                }`}
                style={{ textAlign: 'left', cursor: item.id < step ? 'pointer' : 'default' }}
              >
                <span>{step > item.id ? '✓' : '●'}</span>
                <span>{item.title}</span>
              </button>
            ))}
          </div>

          {errorMsg && <div className="alert alert-error">{errorMsg}</div>}

          <div className="apply-layout">
            {/* LEFT: MULTI-STEP APPLICATION FORM */}
            <form onSubmit={handleCheckoutSubmit} className="card" style={{ padding: '30px' }}>
              {step === 1 && (
                <div>
                  <h2 style={{ fontSize: '1.35rem', marginBottom: '20px' }}>
                    Step 1: Commuter Personal Details
                  </h2>
                  <div className="grid-2" style={{ gap: '16px' }}>
                    <div className="form-group">
                      <label className="form-label" htmlFor="applicantName">Full Name (as on Aadhaar) *</label>
                      <input
                        id="applicantName"
                        name="applicantName"
                        className="form-input"
                        value={formData.applicantName}
                        onChange={handleChange}
                        placeholder="e.g., Aarav Sharma"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="applicantEmail">Email Address *</label>
                      <input
                        id="applicantEmail"
                        name="applicantEmail"
                        type="email"
                        className="form-input"
                        value={formData.applicantEmail}
                        onChange={handleChange}
                        placeholder="aarav.sharma@gmail.com"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="applicantPhone">Mobile Number *</label>
                      <input
                        id="applicantPhone"
                        name="applicantPhone"
                        className="form-input"
                        value={formData.applicantPhone}
                        onChange={handleChange}
                        placeholder="+91 98450 23489"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="dateOfBirth">Date of Birth *</label>
                      <input
                        id="dateOfBirth"
                        name="dateOfBirth"
                        type="date"
                        className="form-input"
                        value={formData.dateOfBirth}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="address">Bengaluru Residential Address *</label>
                    <input
                      id="address"
                      name="address"
                      className="form-input"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="e.g., 42 100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038"
                      required
                    />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div>
                  <h2 style={{ fontSize: '1.35rem', marginBottom: '20px' }}>
                    Step 2: Select Bus Pass Category, Bengaluru Corridor &amp; Duration
                  </h2>
                  <div className="form-group">
                    <label className="form-label" htmlFor="categoryId">Bus Pass Category *</label>
                    <select
                      id="categoryId"
                      name="categoryId"
                      className="form-select"
                      value={formData.categoryId}
                      onChange={handleChange}
                    >
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.name} (From {formatINR(cat.monthlyPrice)}/mo)
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="institutionOrCompany">
                      {isStudentPass
                        ? 'Bengaluru College / University *'
                        : 'Tech Park / Workplace / Commuter Hub'}
                    </label>
                    <select
                      id="institutionOrCompany"
                      name="institutionOrCompany"
                      className="form-select"
                      value={formData.institutionOrCompany}
                      onChange={handleChange}
                    >
                      {(isStudentPass ? BENGALURU_COLLEGES : BENGALURU_COMPANIES).map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="routeZone">
                      Bengaluru Bus Corridor / Route Zone *
                    </label>
                    <select
                      id="routeZone"
                      name="routeZone"
                      className="form-select"
                      value={formData.routeZone}
                      onChange={handleChange}
                    >
                      {BENGALURU_ROUTE_ZONES.map((zone) => (
                        <option key={zone} value={zone}>
                          {zone}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Validity Plan Duration *</label>
                    <div className="grid-3" style={{ gap: '12px' }}>
                      {[
                        { key: 'MONTHLY', label: 'Monthly', sub: '30 Days', badge: null, price: selectedCategory?.monthlyPrice },
                        { key: 'QUARTERLY', label: 'Quarterly', sub: '90 Days', badge: 'Save 10%', price: selectedCategory?.quarterlyPrice },
                        { key: 'ANNUAL', label: 'Annual', sub: '365 Days', badge: 'Best Value', price: selectedCategory?.annualPrice }
                      ].map((tier) => (
                        <button
                          key={tier.key}
                          type="button"
                          onClick={() => setFormData((prev) => ({ ...prev, planDuration: tier.key }))}
                          className={`card ${
                            formData.planDuration === tier.key ? 'payment-option selected' : 'payment-option'
                          }`}
                          style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '4px', marginBottom: 0 }}
                        >
                          <div className="flex w-full items-center justify-between gap-1">
                            <strong style={{ fontSize: '0.95rem' }}>{tier.label}</strong>
                            {tier.badge && (
                              <span className="rounded-full bg-teal-500/15 px-2 py-0.5 text-[10px] font-bold text-teal-700 dark:text-teal-300">
                                {tier.badge}
                              </span>
                            )}
                          </div>
                          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{tier.sub}</span>
                          <strong style={{ color: 'var(--brand-primary)', fontSize: '1.15rem' }}>
                            {formatINR(tier.price)}
                          </strong>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div>
                  <h2 style={{ fontSize: '1.35rem', marginBottom: '20px' }}>
                    Step 3: Aadhaar / ID Verification &amp; Commuter Photo
                  </h2>
                  <div className="grid-2" style={{ gap: '16px' }}>
                    <div className="form-group">
                      <label className="form-label" htmlFor="idProofType">Government / Student ID Type *</label>
                      <select
                        id="idProofType"
                        name="idProofType"
                        className="form-select"
                        value={formData.idProofType}
                        onChange={handleChange}
                      >
                        <option value="Aadhaar Card">Aadhaar Card</option>
                        <option value="College / University ID + Aadhaar">College / University ID + Aadhaar</option>
                        <option value="Voter ID / Driving License">Voter ID / Driving License</option>
                        <option value="Senior Citizen ID Card">Senior Citizen ID Card</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="idProofNumber">ID Reference Number *</label>
                      <input
                        id="idProofNumber"
                        name="idProofNumber"
                        className="form-input"
                        value={formData.idProofNumber}
                        onChange={handleChange}
                        placeholder="e.g., 4589 2310 8921"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid-2" style={{ gap: '16px' }}>
                    <div className="form-group">
                      <label className="form-label" htmlFor="photoUpload">
                        Passport-Size Commuter Photo (JPG/PNG)
                      </label>
                      <input
                        id="photoUpload"
                        type="file"
                        accept="image/*"
                        className="form-input"
                        onChange={handlePhotoUpload}
                      />
                      {formData.photoFileName && (
                        <small style={{ color: 'var(--brand-secondary)' }}>
                          Selected: {formData.photoFileName}
                        </small>
                      )}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="docUpload">
                        Aadhaar / College ID Document (PDF/JPG)
                      </label>
                      <input
                        id="docUpload"
                        type="file"
                        accept=".pdf,image/*"
                        className="form-input"
                        onChange={handleDocumentUpload}
                      />
                      {formData.documentFileName && (
                        <small style={{ color: 'var(--brand-secondary)' }}>
                          Selected: {formData.documentFileName}
                        </small>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 4: REAL FARE UI WITH SIMULATED FREE PAYMENT */}
              {step === 4 && (
                <div>
                  <h2 style={{ fontSize: '1.35rem', marginBottom: '20px' }}>
                    Step 4: Secure Payment Checkout (INR)
                  </h2>
                  <div style={{ marginBottom: '20px' }}>
                    <img
                      src={TRANSIT_PHOTOS.contactlessPay}
                      alt="Cashless UPI and card payment checkout"
                      style={{ width: '100%', height: '160px', objectFit: 'cover', borderRadius: 'var(--radius-md)' }}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Select Payment Method</label>
                    {[
                      { key: 'UPI', label: 'Instant UPI / QR Pay (GPay, PhonePe, BHIM)', badge: 'Zero Fee' },
                      { key: 'CREDIT_CARD', label: 'RuPay / Visa / Mastercard Debit or Credit', badge: 'Instant' },
                      { key: 'NET_BANKING', label: 'NetBanking (SBI, Canara, HDFC, ICICI)', badge: '50+ Banks' }
                    ].map((method) => (
                      <label
                        key={method.key}
                        className={`payment-option ${
                          formData.paymentMethod === method.key ? 'selected' : ''
                        }`}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <input
                            type="radio"
                            name="paymentMethod"
                            value={method.key}
                            checked={formData.paymentMethod === method.key}
                            onChange={handleChange}
                          />
                          <strong>{method.label}</strong>
                        </div>
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                          {method.badge}
                        </span>
                      </label>
                    ))}
                  </div>

                  {formData.paymentMethod === 'CREDIT_CARD' && (
                    <div className="grid-2" style={{ gap: '16px' }}>
                      <div className="form-group">
                        <label className="form-label" htmlFor="cardNumber">Card Number</label>
                        <input
                          id="cardNumber"
                          name="cardNumber"
                          className="form-input"
                          value={formData.cardNumber}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label" htmlFor="cardExpiry">Expiry (MM/YY)</label>
                        <input
                          id="cardExpiry"
                          name="cardExpiry"
                          className="form-input"
                          value={formData.cardExpiry}
                          onChange={handleChange}
                        />
                      </div>
                    </div>
                  )}

                  {formData.paymentMethod === 'UPI' && (
                    <div className="form-group">
                      <label className="form-label" htmlFor="upiId">UPI ID / VPA</label>
                      <input
                        id="upiId"
                        name="upiId"
                        className="form-input"
                        value={formData.upiId}
                        onChange={handleChange}
                        placeholder="yourname@okicici"
                      />
                    </div>
                  )}
                </div>
              )}

              {/* WIZARD NAVIGATION BUTTONS */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: '12px',
                  marginTop: '24px',
                  paddingTop: '20px',
                  borderTop: '1px solid var(--border-color)'
                }}
              >
                {step > 1 ? (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    disabled={submitting}
                    onClick={() => setStep((prev) => prev - 1)}
                  >
                    ← Previous Step
                  </button>
                ) : (
                  <div />
                )}

                {step < 4 ? (
                  <button
                    type="button"
                    className="group/btn inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:from-orange-600 hover:to-orange-700 hover:shadow-lg hover:shadow-orange-500/35 active:scale-[0.98] cursor-pointer"
                    onClick={handleNextStep}
                  >
                    <span>Continue</span>
                    <span className="inline-block transition-transform duration-300 group-hover/btn:translate-x-1">
                      →
                    </span>
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="group/btn inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-orange-500/30 transition-all duration-300 hover:from-orange-600 hover:to-orange-700 hover:shadow-xl hover:shadow-orange-500/45 active:scale-[0.98] disabled:opacity-75 cursor-pointer"
                    disabled={submitting}
                  >
                    {submitting ? (
                      <>
                        <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                        <span>Processing Payment...</span>
                      </>
                    ) : (
                      <>
                        <span>Pay {formatINR(currentFare)} &amp; Activate Pass</span>
                        <span className="inline-block transition-transform duration-300 group-hover/btn:translate-x-1">
                          →
                        </span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </form>

            {/* RIGHT: LIVE DIGITAL PASS PREVIEW & FARE SUMMARY */}
            <aside className="card summary-sticky">
              <div className="mb-4 flex items-center justify-between">
                <h3 style={{ fontSize: '1.15rem', margin: 0 }}>Live E-Bus Pass Preview</h3>
                <span className="rounded-full bg-teal-500/15 px-2.5 py-1 text-[11px] font-bold text-teal-700 dark:text-teal-300">
                  QR-Verified
                </span>
              </div>

              <PassPreviewCard
                passNumber="KA-BLR-2026-PREVIEW"
                holderName={formData.applicantName || 'Commuter Name'}
                categoryName={selectedCategory?.name || 'Bus Pass'}
                routeZone={formData.routeZone}
                validUntil={formData.planDuration}
                status="DRAFT"
                photoUrl={photoPreviewUrl}
              />

              <div
                style={{
                  marginTop: '22px',
                  paddingTop: '18px',
                  borderTop: '1px solid var(--border-color)',
                  display: 'grid',
                  gap: '10px',
                  fontSize: '0.92rem'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Pass Category</span>
                  <strong>{selectedCategory?.name}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>
                    {isStudentPass ? 'Institution' : 'Corridor / Hub'}
                  </span>
                  <strong className="text-right text-xs">{formData.institutionOrCompany}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Billing Cycle</span>
                  <strong>{formData.planDuration}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Smart Card / Portal Fee</span>
                  <strong style={{ color: 'var(--brand-secondary)' }}>₹0 (Waived)</strong>
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    paddingTop: '12px',
                    borderTop: '1px solid var(--border-color)',
                    fontSize: '1.18rem'
                  }}
                >
                  <strong>Total Payable</strong>
                  <strong style={{ color: 'var(--brand-primary)' }}>{formatINR(currentFare)}</strong>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
