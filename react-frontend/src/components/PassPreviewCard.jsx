import React from 'react';

/**
 * Reusable Digital Smart E-Bus Pass Preview Card (Bengaluru Transit Edition).
 */
export default function PassPreviewCard({
  passNumber = 'KA-BLR-2026-10482',
  holderName = 'Aarav Sharma',
  categoryName = 'General Commuter Pass',
  routeZone = 'All Bengaluru Zones • Routes 500D / 335E / 201R',
  validUntil = '2027-02-28',
  status = 'ACTIVE',
  photoUrl = 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80'
}) {
  return (
    <div className="digital-pass-card">
      <div className="pass-card-top">
        <div>
          <span className="pass-meta-label">Bengaluru Digital E-Bus Pass • QR Smart Ticket</span>
          <strong style={{ fontSize: '1.1rem', letterSpacing: '0.03em' }}>{passNumber}</strong>
        </div>
        <span className="pass-status-pill">✓ {status}</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
        <img
          src={photoUrl}
          alt={holderName}
          style={{
            width: '58px',
            height: '58px',
            borderRadius: '14px',
            objectFit: 'cover',
            border: '2px solid rgba(255,255,255,0.45)'
          }}
        />
        <div style={{ flex: 1, minWidth: 0 }}>
          <span className="pass-meta-label">Bus Pass Holder</span>
          <div style={{ fontSize: '1.18rem', fontWeight: 700 }} className="truncate">
            {holderName}
          </div>
          <div style={{ fontSize: '0.85rem', color: '#FDBA74', fontWeight: 600 }} className="truncate">
            {categoryName}
          </div>
        </div>

        {/* Conductor Scan QR Badge */}
        <div
          title="QR-Verified Smart Pass"
          style={{
            width: '54px',
            height: '54px',
            background: '#ffffff',
            borderRadius: '10px',
            padding: '5px',
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '3px',
            flexShrink: 0
          }}
        >
          <span style={{ background: '#0F294A', borderRadius: '2px' }} />
          <span style={{ background: '#CBD5E1', borderRadius: '2px' }} />
          <span style={{ background: '#0F294A', borderRadius: '2px' }} />
          <span style={{ background: '#CBD5E1', borderRadius: '2px' }} />
          <span style={{ background: '#F97316', borderRadius: '2px' }} />
          <span style={{ background: '#0F294A', borderRadius: '2px' }} />
          <span style={{ background: '#0F294A', borderRadius: '2px' }} />
          <span style={{ background: '#0F294A', borderRadius: '2px' }} />
          <span style={{ background: '#0D9488', borderRadius: '2px' }} />
        </div>
      </div>

      <div className="pass-card-meta">
        <div>
          <span className="pass-meta-label">Bus Corridor / Route</span>
          <strong className="line-clamp-2">{routeZone}</strong>
        </div>
        <div>
          <span className="pass-meta-label">Valid Through</span>
          <strong>{validUntil}</strong>
        </div>
      </div>
    </div>
  );
}
