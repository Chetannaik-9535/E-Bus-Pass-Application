import React, { useEffect, useMemo, useState } from 'react';
import { fetchAdminPassesApi, fetchAdminUsersApi } from '../services/api';
import { formatINR } from '../data/fallbackData';

function formatDateTime(value) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short'
  });
}

/**
 * Admin / Database Records Page ('/admin/users').
 * Displays all registered/logged-in users (from Spring Boot GET /api/admin/users)
 * and all issued bus passes & simulated free payments (GET /api/admin/passes),
 * with automatic localStorage fallback when Spring Boot is offline.
 */
export default function AdminUsersPage() {
  const [activeTab, setActiveTab] = useState('users');
  const [users, setUsers] = useState([]);
  const [passes, setPasses] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLiveDb, setIsLiveDb] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    try {
      const [apiUsers, apiPasses] = await Promise.all([
        fetchAdminUsersApi(),
        fetchAdminPassesApi()
      ]);
      setUsers(Array.isArray(apiUsers) ? apiUsers : []);
      setPasses(Array.isArray(apiPasses) ? apiPasses : []);
      setIsLiveDb(true);
    } catch {
      // Offline fallback: inspect local demo records saved in localStorage
      const localUsers = JSON.parse(localStorage.getItem('ebus_users_local') || '[]');
      const localPasses = JSON.parse(localStorage.getItem('ebus_passes_local') || '[]');
      setUsers(localUsers);
      setPasses(localPasses);
      setIsLiveDb(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const filteredUsers = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return users;
    return users.filter(
      (u) =>
        (u.fullName || '').toLowerCase().includes(q) ||
        (u.email || '').toLowerCase().includes(q) ||
        (u.phone || '').toLowerCase().includes(q)
    );
  }, [users, searchTerm]);

  const filteredPasses = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return passes;
    return passes.filter(
      (p) =>
        (p.passNumber || '').toLowerCase().includes(q) ||
        (p.applicantName || '').toLowerCase().includes(q) ||
        (p.applicantEmail || '').toLowerCase().includes(q) ||
        (p.transactionRef || '').toLowerCase().includes(q)
    );
  }, [passes, searchTerm]);

  return (
    <div className="page-enter">
      <section className="page-banner">
        <div className="container">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <span className="section-eyebrow !mb-0">Admin &amp; Database Inspector</span>
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold ${
                isLiveDb
                  ? 'border-teal-500/35 bg-teal-500/10 text-teal-700 dark:text-teal-300'
                  : 'border-amber-500/35 bg-amber-500/10 text-amber-700 dark:text-amber-300'
              }`}
            >
              <span className={`h-2 w-2 rounded-full ${isLiveDb ? 'bg-teal-500' : 'bg-amber-500'}`} />
              {isLiveDb
                ? 'Live MySQL Data (/api/admin/users & /api/admin/passes)'
                : 'Offline Mode • Viewing Local Browser Records'}
            </span>
          </div>

          <h1>Logged-In Users &amp; Issued Bus Passes</h1>
          <p>
            Inspect every registered/logged-in commuter account, login timestamps, and issued
            Bengaluru E-Bus Passes with simulated payment transaction IDs.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Quick MySQL Reference Banner */}
          <div className="card mb-6 p-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 style={{ fontSize: '1rem', marginBottom: '4px' }}>
                  Quick MySQL Inspection Queries (Database: <code>ebuspass_db</code>)
                </h2>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  Tables: <code>users</code>, <code>bus_passes</code>, <code>payments</code>,{' '}
                  <code>pass_categories</code>, <code>feedback</code>, <code>contact_messages</code>
                </p>
              </div>
              <button type="button" onClick={loadData} className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '0.84rem' }}>
                ↻ Refresh Records
              </button>
            </div>
            <div className="mt-3 grid gap-2 rounded-xl bg-slate-900 p-3.5 font-mono text-xs text-slate-100 sm:grid-cols-2">
              <div>SELECT id, full_name, email, login_count, last_login_at FROM users;</div>
              <div>SELECT pass_number, applicant_name, total_fare, payment_status FROM bus_passes;</div>
            </div>
          </div>

          {/* Controls: Tabs + Search */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-sm dark:border-slate-700 dark:bg-slate-900">
              <button
                type="button"
                onClick={() => setActiveTab('users')}
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition-all cursor-pointer ${
                  activeTab === 'users'
                    ? 'bg-[#0F294A] text-white dark:bg-orange-500'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Logged-In Users ({users.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('passes')}
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition-all cursor-pointer ${
                  activeTab === 'passes'
                    ? 'bg-[#0F294A] text-white dark:bg-orange-500'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Issued Bus Passes ({passes.length})
              </button>
            </div>

            <input
              type="search"
              className="form-input"
              style={{ maxWidth: '320px' }}
              placeholder="Search by name, email, pass ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Table View */}
          {loading ? (
            <div className="card p-10 text-center">Loading database records...</div>
          ) : activeTab === 'users' ? (
            <div className="card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wider text-slate-600 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
                      <th className="px-5 py-3.5">ID</th>
                      <th className="px-5 py-3.5">Commuter</th>
                      <th className="px-5 py-3.5">Email</th>
                      <th className="px-5 py-3.5">Phone</th>
                      <th className="px-5 py-3.5">Role</th>
                      <th className="px-5 py-3.5">Logins</th>
                      <th className="px-5 py-3.5">Last Login</th>
                      <th className="px-5 py-3.5">Created At</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredUsers.length === 0 ? (
                      <tr>
                        <td colSpan="8" className="px-5 py-10 text-center text-slate-500">
                          No matching user records found.
                        </td>
                      </tr>
                    ) : (
                      filteredUsers.map((u) => (
                        <tr
                          key={`${u.id}-${u.email}`}
                          className="border-b border-slate-200/80 transition-colors hover:bg-slate-50/70 dark:border-slate-800 dark:hover:bg-slate-800/40"
                        >
                          <td className="px-5 py-3.5 font-mono text-xs">#{u.id}</td>
                          <td className="px-5 py-3.5">
                            <div className="flex items-center gap-3">
                              <img
                                src={
                                  u.profilePhotoUrl ||
                                  'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80'
                                }
                                alt={u.fullName}
                                className="h-8 w-8 rounded-full object-cover"
                              />
                              <span className="font-semibold">{u.fullName}</span>
                            </div>
                          </td>
                          <td className="px-5 py-3.5">{u.email}</td>
                          <td className="px-5 py-3.5 whitespace-nowrap">{u.phone}</td>
                          <td className="px-5 py-3.5">
                            <span className="rounded-full bg-teal-500/15 px-2.5 py-0.5 text-xs font-bold text-teal-700 dark:text-teal-300">
                              {u.role || 'COMMUTER'}
                            </span>
                          </td>
                          <td className="px-5 py-3.5 font-bold">{u.loginCount ?? 1}</td>
                          <td className="px-5 py-3.5 whitespace-nowrap text-xs">
                            {formatDateTime(u.lastLoginAt)}
                          </td>
                          <td className="px-5 py-3.5 whitespace-nowrap text-xs">
                            {formatDateTime(u.createdAt)}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wider text-slate-600 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
                      <th className="px-5 py-3.5">Pass ID</th>
                      <th className="px-5 py-3.5">Applicant</th>
                      <th className="px-5 py-3.5">Category &amp; Plan</th>
                      <th className="px-5 py-3.5">Corridor / Institution</th>
                      <th className="px-5 py-3.5">Validity</th>
                      <th className="px-5 py-3.5">Fare &amp; Payment</th>
                      <th className="px-5 py-3.5">Transaction Ref</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredPasses.length === 0 ? (
                      <tr>
                        <td colSpan="7" className="px-5 py-10 text-center text-slate-500">
                          No bus passes issued yet. Apply &amp; Pay on the portal to generate one!
                        </td>
                      </tr>
                    ) : (
                      filteredPasses.map((p) => (
                        <tr
                          key={p.passNumber}
                          className="border-b border-slate-200/80 transition-colors hover:bg-slate-50/70 dark:border-slate-800 dark:hover:bg-slate-800/40"
                        >
                          <td className="px-5 py-3.5 font-mono text-xs font-bold text-orange-600 dark:text-orange-400">
                            {p.passNumber}
                          </td>
                          <td className="px-5 py-3.5">
                            <div className="font-semibold">{p.applicantName}</div>
                            <div className="text-xs text-slate-500">{p.applicantEmail}</div>
                          </td>
                          <td className="px-5 py-3.5">
                            <div className="font-medium">{p.categoryName}</div>
                            <div className="text-xs text-slate-500">{p.planDuration}</div>
                          </td>
                          <td className="px-5 py-3.5 max-w-xs text-xs">
                            <div>{p.routeZone}</div>
                            {p.institutionOrCompany && (
                              <div className="text-slate-500">{p.institutionOrCompany}</div>
                            )}
                          </td>
                          <td className="px-5 py-3.5 whitespace-nowrap text-xs">
                            {p.validFrom} → {p.validUntil}
                          </td>
                          <td className="px-5 py-3.5">
                            <div className="font-bold">{formatINR(p.totalFare)}</div>
                            <span className="inline-block rounded-full bg-teal-500/15 px-2 py-0.5 text-[11px] font-bold text-teal-700 dark:text-teal-300">
                              {p.paymentStatus || 'PAID - DEMO/FREE'}
                            </span>
                          </td>
                          <td className="px-5 py-3.5 font-mono text-xs">{p.transactionRef}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
