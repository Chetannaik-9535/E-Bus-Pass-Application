import React, { useRef, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { formatINR } from '../data/fallbackData';
import { useToast } from '../context/ToastContext';

/**
 * Masks an ID number so only the last 4 digits/characters are visible on the back side.
 * Example: "123456788921" -> "XXXX-XXXX-8921"
 */
function maskIdNumber(rawId) {
  if (!rawId) return 'XXXX-XXXX-0000';
  const cleaned = String(rawId).trim();
  if (cleaned.length <= 4) return `XXXX-${cleaned}`;
  const last4 = cleaned.slice(-4);
  return `XXXX-XXXX-${last4}`;
}

/**
 * Renders the Front or Back face of the Bengaluru Digital E-Bus Pass
 * using pure hex/rgba styles so html2canvas exports crisp PNG & PDF without oklch issues.
 */
function PassFaceFront({ pass, photoUrl }) {
  const qrPayload = JSON.stringify({
    passId: pass.passNumber,
    holder: pass.applicantName,
    category: pass.categoryName,
    route: pass.routeZone,
    validFrom: pass.validFrom,
    validUntil: pass.validUntil,
    payment: pass.paymentStatus || 'PAID - DEMO/FREE'
  });

  return (
    <div
      style={{
        width: '100%',
        minHeight: '320px',
        borderRadius: '18px',
        padding: '22px 24px',
        background: 'linear-gradient(135deg, #0F294A 0%, #173F73 58%, #0D9488 100%)',
        color: '#FFFFFF',
        border: '1px solid rgba(255,255,255,0.22)',
        boxShadow: '0 18px 36px rgba(9, 27, 51, 0.35)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        fontFamily: "'Inter', sans-serif",
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Top Saffron Accent Bar */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '5px',
          background: 'linear-gradient(90deg, #F97316 0%, #FB923C 50%, #2DD4BF 100%)'
        }}
      />

      {/* Header Row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
        <div>
          <div
            style={{
              fontSize: '10px',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: '#FDBA74',
              fontWeight: 700
            }}
          >
            Bengaluru Digital E-Bus Pass
          </div>
          <div style={{ fontSize: '17px', fontWeight: 800, letterSpacing: '0.03em', marginTop: '2px' }}>
            {pass.passNumber}
          </div>
        </div>
        <span
          style={{
            padding: '5px 11px',
            borderRadius: '9999px',
            backgroundColor: 'rgba(13, 148, 136, 0.35)',
            border: '1px solid rgba(94, 234, 212, 0.65)',
            color: '#99F6E4',
            fontSize: '10px',
            fontWeight: 800,
            letterSpacing: '0.05em',
            whiteSpace: 'nowrap'
          }}
        >
          ✓ ACTIVE &amp; VERIFIED
        </span>
      </div>

      {/* Holder & QR Row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px', margin: '16px 0' }}>
        <img
          src={photoUrl}
          alt={pass.applicantName}
          crossOrigin="anonymous"
          style={{
            width: '66px',
            height: '66px',
            borderRadius: '14px',
            objectFit: 'cover',
            border: '2px solid rgba(255,255,255,0.55)',
            backgroundColor: '#1E3A5F',
            flexShrink: 0
          }}
        />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: '10px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.72)' }}>
            Pass Holder
          </div>
          <div style={{ fontSize: '18px', fontWeight: 800, lineHeight: 1.2, wordBreak: 'break-word' }}>
            {pass.applicantName}
          </div>
          <div style={{ fontSize: '12px', color: '#FDBA74', fontWeight: 700, marginTop: '3px' }}>
            {pass.categoryName} ({pass.planDuration})
          </div>
          {pass.institutionOrCompany && (
            <div style={{ fontSize: '11px', color: '#E2E8F0', marginTop: '2px' }}>
              {pass.institutionOrCompany}
            </div>
          )}
        </div>

        {/* Real Scannable QR Code */}
        <div
          style={{
            backgroundColor: '#FFFFFF',
            padding: '7px',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
          }}
        >
          <QRCodeSVG
            value={qrPayload}
            size={74}
            level="M"
            fgColor="#0F294A"
            bgColor="#FFFFFF"
          />
        </div>
      </div>

      {/* Corridor & Validity Footer */}
      <div
        style={{
          borderTop: '1px solid rgba(255,255,255,0.2)',
          paddingTop: '12px',
          display: 'grid',
          gridTemplateColumns: '1.4fr 0.8fr 0.8fr',
          gap: '10px',
          fontSize: '11px'
        }}
      >
        <div>
          <span style={{ display: 'block', fontSize: '9px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.68)' }}>
            Bus Corridor / Route
          </span>
          <strong style={{ fontSize: '11px', lineHeight: 1.3 }}>{pass.routeZone}</strong>
        </div>
        <div>
          <span style={{ display: 'block', fontSize: '9px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.68)' }}>
            Valid From
          </span>
          <strong>{pass.validFrom}</strong>
        </div>
        <div>
          <span style={{ display: 'block', fontSize: '9px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.68)' }}>
            Valid Through
          </span>
          <strong style={{ color: '#99F6E4' }}>{pass.validUntil}</strong>
        </div>
      </div>
    </div>
  );
}

function PassFaceBack({ pass }) {
  return (
    <div
      style={{
        width: '100%',
        minHeight: '320px',
        borderRadius: '18px',
        padding: '22px 24px',
        background: 'linear-gradient(155deg, #F8FAFC 0%, #EFF6FF 100%)',
        color: '#0F294A',
        border: '1px solid #CBD5E1',
        boxShadow: '0 18px 36px rgba(9, 27, 51, 0.16)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        fontFamily: "'Inter', sans-serif",
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Top Navy & Saffron Stripe */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '5px',
          background: 'linear-gradient(90deg, #0F294A 0%, #F97316 100%)'
        }}
      />

      {/* Verification & Payment Strip */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '10px',
          paddingBottom: '10px',
          borderBottom: '1px solid #CBD5E1'
        }}
      >
        <div>
          <div style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>
            ID Verification ({pass.idProofType || 'Aadhaar Card'})
          </div>
          <div style={{ fontSize: '13px', fontWeight: 800, color: '#0F294A' }}>
            {maskIdNumber(pass.idProofNumber)} • <span style={{ color: '#0D9488' }}>VERIFIED</span>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '10px', fontWeight: 700, color: '#64748B' }}>
            {pass.transactionRef}
          </div>
          <span
            style={{
              display: 'inline-block',
              marginTop: '2px',
              padding: '3px 8px',
              borderRadius: '9999px',
              backgroundColor: 'rgba(13, 148, 136, 0.14)',
              color: '#0D9488',
              fontSize: '10px',
              fontWeight: 800
            }}
          >
            {pass.paymentStatus || 'PAID - DEMO/FREE'} ({formatINR(pass.totalFare)})
          </span>
        </div>
      </div>

      {/* Commuter Contact Details */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '10px',
          padding: '10px 0',
          fontSize: '11px'
        }}
      >
        <div>
          <span style={{ display: 'block', fontSize: '9px', color: '#64748B', textTransform: 'uppercase' }}>
            Commuter Phone
          </span>
          <strong>{pass.applicantPhone}</strong>
        </div>
        <div>
          <span style={{ display: 'block', fontSize: '9px', color: '#64748B', textTransform: 'uppercase' }}>
            Registered Email
          </span>
          <strong style={{ wordBreak: 'break-all' }}>{pass.applicantEmail}</strong>
        </div>
      </div>

      {/* Terms & Conditions */}
      <div
        style={{
          backgroundColor: '#FFFFFF',
          border: '1px solid #E2E8F0',
          borderRadius: '10px',
          padding: '10px 12px',
          fontSize: '10px',
          color: '#334155',
          lineHeight: 1.45
        }}
      >
        <strong style={{ display: 'block', color: '#0F294A', marginBottom: '3px' }}>
          Terms &amp; Conditions (Bengaluru Bus Network):
        </strong>
        1. Non-transferable digital pass valid for the named holder on Bengaluru Ordinary, Electric, and Vajra AC buses as per plan.<br />
        2. Present this QR pass along with original Aadhaar / College ID when requested by conductor or inspection staff.<br />
        3. Valid strictly between {pass.validFrom} and {pass.validUntil}.
      </div>

      {/* Helpline, HQ Address & Official Digital Stamp */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: '12px',
          paddingTop: '10px',
          fontSize: '10px',
          color: '#475569'
        }}
      >
        <div style={{ flex: 1 }}>
          <div><strong>Toll-Free Helpline:</strong> 1800-425-7890</div>
          <div>
            <strong>HQ:</strong> BMTC Shanthinagar Bus Station Complex, KH Road, Shanthinagar, Bengaluru 560027
          </div>
        </div>

        {/* Official Digital Authority Stamp */}
        <div style={{ textAlign: 'center', flexShrink: 0 }}>
          <svg width="78" height="36" viewBox="0 0 90 42" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="2" width="86" height="38" rx="6" stroke="#0F294A" strokeWidth="1.5" strokeDasharray="3 2" />
            <path d="M12 24C22 14 34 30 46 18C54 10 64 26 76 17" stroke="#0D9488" strokeWidth="2.2" strokeLinecap="round" />
            <text x="45" y="35" textAnchor="middle" fill="#0F294A" fontSize="7" fontWeight="700">
              ISSUING AUTHORITY
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
}

/**
 * Displays BOTH Front and Back sides of the activated Digital E-Bus Pass with:
 * - Toggle between "Side-by-Side View" and "Interactive Flip View"
 * - High-resolution PDF export (Front + Back) using html2canvas + jsPDF
 * - High-resolution PNG export for both Front and Back sides
 */
export default function DigitalPassFrontBack({ pass, photoUrl }) {
  const [viewMode, setViewMode] = useState('side-by-side');
  const [isFlipped, setIsFlipped] = useState(false);
  const [exporting, setExporting] = useState('');
  const { showToast } = useToast();

  // Off-screen fixed-width export nodes ensure crystal-clear 520px exports regardless of screen size
  const exportFrontRef = useRef(null);
  const exportBackRef = useRef(null);

  const captureCanvas = async (element) => {
    return html2canvas(element, {
      scale: 2,
      useCORS: true,
      allowTaint: false,
      backgroundColor: '#FFFFFF'
    });
  };

  const handleDownloadPdf = async () => {
    if (!exportFrontRef.current || !exportBackRef.current) return;
    setExporting('pdf');
    try {
      const [frontCanvas, backCanvas] = await Promise.all([
        captureCanvas(exportFrontRef.current),
        captureCanvas(exportBackRef.current)
      ]);

      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
      const pageWidth = pdf.internal.pageSize.getWidth();
      const cardWidthMm = 170;
      const xOffset = (pageWidth - cardWidthMm) / 2;

      const frontHeightMm = (frontCanvas.height * cardWidthMm) / frontCanvas.width;
      const backHeightMm = (backCanvas.height * cardWidthMm) / backCanvas.width;

      pdf.setFontSize(14);
      pdf.setTextColor(15, 41, 74);
      pdf.text('Bengaluru Digital E-Bus Pass — Official Smart Pass', pageWidth / 2, 16, { align: 'center' });

      pdf.setFontSize(10);
      pdf.setTextColor(100, 116, 139);
      pdf.text('FRONT SIDE', xOffset, 25);
      pdf.addImage(frontCanvas.toDataURL('image/png'), 'PNG', xOffset, 28, cardWidthMm, frontHeightMm);

      const backStartY = 28 + frontHeightMm + 16;
      pdf.text('BACK SIDE', xOffset, backStartY - 3);
      pdf.addImage(backCanvas.toDataURL('image/png'), 'PNG', xOffset, backStartY, cardWidthMm, backHeightMm);

      pdf.save(`Digital-E-Bus-Pass-${pass.passNumber}.pdf`);
      showToast(`Saved Digital-E-Bus-Pass-${pass.passNumber}.pdf`, 'success', 'PDF Downloaded');
    } catch (err) {
      showToast('Could not generate PDF. Please try PNG download or check image permissions.', 'error', 'Export Failed');
    } finally {
      setExporting('');
    }
  };

  const handleDownloadPngs = async () => {
    if (!exportFrontRef.current || !exportBackRef.current) return;
    setExporting('png');
    try {
      const [frontCanvas, backCanvas] = await Promise.all([
        captureCanvas(exportFrontRef.current),
        captureCanvas(exportBackRef.current)
      ]);

      const triggerDownload = (dataUrl, filename) => {
        const link = document.createElement('a');
        link.href = dataUrl;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      };

      triggerDownload(frontCanvas.toDataURL('image/png'), `${pass.passNumber}-front.png`);
      setTimeout(() => {
        triggerDownload(backCanvas.toDataURL('image/png'), `${pass.passNumber}-back.png`);
      }, 250);

      showToast(`Downloaded Front & Back PNGs for ${pass.passNumber}`, 'success', 'PNG Images Saved');
    } catch (err) {
      showToast('Could not export PNG images.', 'error', 'Export Failed');
    } finally {
      setExporting('');
    }
  };

  return (
    <div>
      {/* View Switcher & Download Actions Toolbar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-700 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => setViewMode('side-by-side')}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
              viewMode === 'side-by-side'
                ? 'bg-[#0F294A] text-white shadow-sm dark:bg-orange-500'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Side-by-Side View
          </button>
          <button
            type="button"
            onClick={() => setViewMode('flip')}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
              viewMode === 'flip'
                ? 'bg-[#0F294A] text-white shadow-sm dark:bg-orange-500'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Interactive Flip View
          </button>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={Boolean(exporting)}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md transition-all hover:from-orange-600 hover:to-orange-700 hover:shadow-lg disabled:opacity-60 cursor-pointer"
          >
            <span>{exporting === 'pdf' ? 'Generating PDF...' : '⬇ Download Front & Back Pass (PDF)'}</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadPngs}
            disabled={Boolean(exporting)}
            className="btn btn-secondary"
            style={{ padding: '10px 16px', fontSize: '0.78rem' }}
          >
            {exporting === 'png' ? 'Exporting PNGs...' : '🖼 Download Pass Images (PNG)'}
          </button>
        </div>
      </div>

      {/* MODE 1: SIDE-BY-SIDE FRONT & BACK PREVIEW */}
      {viewMode === 'side-by-side' ? (
        <div className="grid-2" style={{ gap: '24px' }}>
          <div>
            <div className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Front Side — Digital QR Smart Pass
            </div>
            <PassFaceFront pass={pass} photoUrl={photoUrl} />
          </div>
          <div>
            <div className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Back Side — Aadhaar Verification &amp; Terms
            </div>
            <PassFaceBack pass={pass} />
          </div>
        </div>
      ) : (
        /* MODE 2: INTERACTIVE 3D FLIP VIEW */
        <div className="mx-auto max-w-xl">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Showing: {isFlipped ? 'Back Side (Verification & Terms)' : 'Front Side (QR Pass)'}
            </span>
            <button
              type="button"
              onClick={() => setIsFlipped((prev) => !prev)}
              className="btn btn-secondary"
              style={{ padding: '7px 14px', fontSize: '0.8rem' }}
            >
              ↻ Flip to {isFlipped ? 'Front' : 'Back'} Side
            </button>
          </div>

          <div
            onClick={() => setIsFlipped((prev) => !prev)}
            style={{ perspective: '1200px', cursor: 'pointer' }}
            title="Click card to flip between Front and Back"
          >
            <div
              style={{
                position: 'relative',
                transformStyle: 'preserve-3d',
                transition: 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
                transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
              }}
            >
              <div style={{ backfaceVisibility: 'hidden' }}>
                <PassFaceFront pass={pass} photoUrl={photoUrl} />
              </div>
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)'
                }}
              >
                <PassFaceBack pass={pass} />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Hidden fixed-size print containers for consistent PNG & PDF export */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          left: '-9999px',
          top: 0,
          width: '540px',
          pointerEvents: 'none'
        }}
      >
        <div ref={exportFrontRef} style={{ padding: '8px', background: '#FFFFFF' }}>
          <PassFaceFront pass={pass} photoUrl={photoUrl} />
        </div>
        <div ref={exportBackRef} style={{ padding: '8px', background: '#FFFFFF' }}>
          <PassFaceBack pass={pass} />
        </div>
      </div>
    </div>
  );
}
