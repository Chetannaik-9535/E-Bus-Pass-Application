import React from 'react';
import { Link } from 'react-router-dom';
import { BENGALURU_COLLEGES, BENGALURU_TERMINALS, TRANSIT_PHOTOS } from '../data/fallbackData';

const TECH_CORRIDORS = [
  'Manyata Tech Park (Hebbal)',
  'Electronic City Phase 1 & 2',
  'Whitefield / ITPL',
  'Outer Ring Road (Bellandur – Marathahalli)',
  'Bagmane Tech Park (CV Raman Nagar)',
  'Kempegowda International Airport (KIAL Vayu Vajra Shuttle)'
];

const LEADERSHIP_TEAM = [
  {
    name: 'Dr. Kavitha Subramanian',
    role: 'Director of Bengaluru Bus Modernization',
    bio: 'Led the transition from paper Shanthinagar passbooks to real-time QR smart validation across Ordinary, Electric, and Vajra buses.',
    photo: TRANSIT_PHOTOS.teamLeadWoman
  },
  {
    name: 'Vikramaditya Nair',
    role: 'Head of TTMC & Route Operations',
    bio: 'Oversees high-frequency scheduling on 500D, 335E, 201R, and KIAL Vayu Vajra airport corridors.',
    photo: TRANSIT_PHOTOS.teamLeadMan
  },
  {
    name: 'Meera Kulkarni',
    role: 'Student & Senior Concession Lead',
    bio: 'Coordinates Aadhaar-verified student bus passes across RVCE, BMSCE, PES, Christ, and Bangalore University.',
    photo: TRANSIT_PHOTOS.commuterPortrait
  }
];

/**
 * About Page ('/about').
 * Showcases Bengaluru's 6 major bus terminals, colleges, IT tech parks, and operations leadership.
 */
export default function AboutPage() {
  return (
    <div className="page-enter">
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow">About Bengaluru Digital E-Bus Pass</span>
          <h1>Modernizing Public Bus Mobility Across Namma Bengaluru</h1>
          <p>
            Headquartered at BMTC Shanthinagar Bus Station Complex, KH Road, we replace physical
            depot passbooks with instant, QR-verified digital bus passes for students, daily
            commuters, tech-park teams, and senior citizens.
          </p>
        </div>
      </section>

      {/* Mission & Majestic Bus Hub Photo */}
      <section className="section">
        <div className="container grid-2" style={{ alignItems: 'center' }}>
          <div>
            <span className="section-eyebrow">Our Mission</span>
            <h2 className="section-title">Zero Paperwork. Zero Majestic or Shanthinagar Queues.</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>
              Every month, lakhs of Bengaluru students and commuters used to stand in long queues at
              Kempegowda Bus Station (Majestic), Shivajinagar, and TTMC counters to stamp paper bus
              passes.
            </p>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
              Through the Digital India Transit Initiative, our portal connects directly with onboard
              conductor Electronic Ticketing Machines (ETMs) across Ordinary, Electric, and AC Volvo
              Vajra buses—making renewals instant via UPI.
            </p>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <Link
                to="/apply-pay"
                className="group/btn inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:from-orange-600 hover:to-orange-700 hover:shadow-lg hover:shadow-orange-500/35 active:scale-[0.98]"
              >
                <span>Apply for Your Bus Pass</span>
                <span className="inline-block transition-transform duration-300 group-hover/btn:translate-x-1">
                  →
                </span>
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Contact Shanthinagar Desk
              </Link>
            </div>
          </div>

          <div>
            <img
              src={TRANSIT_PHOTOS.majesticHub}
              alt="Kempegowda Bus Station (Majestic) BMTC buses in Bengaluru"
              className="split-photo"
            />
          </div>
        </div>
      </section>

      {/* 6 Major Bengaluru Terminals */}
      <section className="section section-muted">
        <div className="container">
          <div className="section-header centered">
            <span className="section-eyebrow">Major Bengaluru Bus Hubs</span>
            <h2 className="section-title">Seamless Connectivity Across TTMCs &amp; Depots</h2>
            <p className="section-subtitle">
              One QR-Verified Smart Bus Pass works across Bengaluru&apos;s primary bus terminals and
              suburban feeder corridors.
            </p>
          </div>

          <div className="grid-3">
            {BENGALURU_TERMINALS.map((hub) => (
              <div key={hub.name} className="card card-hover feature-card flex h-full flex-col">
                <span
                  style={{
                    alignSelf: 'flex-start',
                    padding: '4px 12px',
                    borderRadius: 'var(--radius-pill)',
                    background: 'var(--brand-secondary-soft)',
                    color: 'var(--brand-secondary)',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    marginBottom: '12px'
                  }}
                >
                  {hub.zone}
                </span>
                <h3 style={{ fontSize: '1.12rem', marginBottom: '8px' }}>{hub.name}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>{hub.detail}</p>
              </div>
            ))}
          </div>

          {/* Partnered Bengaluru Colleges & Tech Corridors */}
          <div className="grid-2 mt-8">
            <div className="card feature-card">
              <h3 style={{ fontSize: '1.15rem', marginBottom: '12px' }}>
                🎓 Campus Feeder Coverage (Student Smart Pass)
              </h3>
              <ul className="grid gap-2 text-sm" style={{ color: 'var(--text-secondary)', listStyle: 'none', padding: 0 }}>
                {BENGALURU_COLLEGES.map((college) => (
                  <li key={college} className="flex items-center gap-2">
                    <span className="text-teal-600 dark:text-teal-400">✓</span>
                    <span>{college}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card feature-card">
              <h3 style={{ fontSize: '1.15rem', marginBottom: '12px' }}>
                💼 IT Parks &amp; Express AC Corridors (Vajra / Vayu Vajra)
              </h3>
              <ul className="grid gap-2 text-sm" style={{ color: 'var(--text-secondary)', listStyle: 'none', padding: 0 }}>
                {TECH_CORRIDORS.map((corridor) => (
                  <li key={corridor} className="flex items-center gap-2">
                    <span className="text-orange-500">●</span>
                    <span>{corridor}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Operations Leadership */}
      <section className="section">
        <div className="container">
          <div className="section-header centered">
            <span className="section-eyebrow">Operations Leadership</span>
            <h2 className="section-title">The Team Keeping Bengaluru Buses Moving</h2>
            <p className="section-subtitle">
              Transit engineers, TTMC coordinators, and passenger care specialists serving daily riders.
            </p>
          </div>

          <div className="grid-3">
            {LEADERSHIP_TEAM.map((member) => (
              <div
                key={member.name}
                className="group card flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:border-orange-400"
              >
                <div className="h-64 shrink-0 overflow-hidden">
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div style={{ padding: '24px' }} className="flex-1">
                  <h3 style={{ fontSize: '1.15rem', marginBottom: '4px' }}>{member.name}</h3>
                  <div
                    style={{
                      color: 'var(--brand-primary)',
                      fontSize: '0.86rem',
                      fontWeight: 600,
                      marginBottom: '10px'
                    }}
                  >
                    {member.role}
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
