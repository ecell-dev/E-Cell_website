import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Image as ImageIcon,
  Search,
  RefreshCw,
  X,
  ExternalLink,
  AlertCircle,
  Users,
  User,
  Receipt,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export interface UnifiedRegistrationRecord {
  source_table: 'registrations' | 'emerge_registrations';
  registration_type: 'individual' | 'team';
  source_id: string;
  registration_id: string | null;
  emerge_registration_id: number | null;
  team_name: string | null;
  full_name: string;
  email: string;
  phone: string;
  college_name: string | null;
  roll_number: string | null;
  branch: string;
  year_of_study: string;
  selected_track: string | null;
  member_2_name: string | null;
  member_3_name: string | null;
  member_4_name: string | null;
  payment_amount: number | null;
  transaction_id: string;
  payment_proof: string | null;
  payment_status: string | null;
  created_at: string;
  screenshot_signed_url: string | null;
}

export default function EmergeRegistrationsPanel() {
  const { currentUser } = useAuth();
  const [registrations, setRegistrations] = useState<UnifiedRegistrationRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filterType, setFilterType] = useState<'all' | 'individual' | 'team'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selected, setSelected] = useState<UnifiedRegistrationRecord | null>(null);
  const [imageLoadError, setImageLoadError] = useState(false);

  const fetchRegistrations = useCallback(async () => {
    if (!currentUser) return;
    setLoading(true);
    setError(null);

    try {
      const idToken = await currentUser.getIdToken();
      const baseUrl =
        import.meta.env.VITE_BACKEND_URL ?? 'https://e-cell-website-navy.vercel.app';
      const res = await fetch(`${baseUrl}/api/emerge-registrations`, {
        headers: {
          Authorization: `Bearer ${idToken}`,
        },
      });

      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(body.error ?? `Request failed (${res.status})`);
      }

      setRegistrations((body.registrations ?? []) as UnifiedRegistrationRecord[]);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Could not load EMERGE registrations from backend.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, [currentUser]);

  useEffect(() => {
    fetchRegistrations();
  }, [fetchRegistrations]);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return registrations.filter((r) => {
      if (filterType !== 'all' && r.registration_type !== filterType) return false;
      if (!q) return true;
      return [
        r.full_name,
        r.email,
        r.phone,
        r.registration_id ?? '',
        r.team_name ?? '',
        r.transaction_id,
        r.branch,
      ].some((v) => v.toLowerCase().includes(q));
    });
  }, [registrations, filterType, searchQuery]);

  const counts = useMemo(
    () => ({
      total: registrations.length,
      individual: registrations.filter((r) => r.registration_type === 'individual').length,
      team: registrations.filter((r) => r.registration_type === 'team').length,
      withScreenshot: registrations.filter((r) => Boolean(r.screenshot_signed_url)).length,
    }),
    [registrations],
  );

  const openModal = (record: UnifiedRegistrationRecord) => {
    setImageLoadError(false);
    setSelected(record);
  };

  return (
    <section
      id="emerge-registrations"
      className="rounded-3xl border border-white/[0.07] bg-white/[0.02] backdrop-blur-xl p-6 space-y-5"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-bold text-white text-lg flex items-center gap-2">
            <Receipt size={18} className="text-sky-400" />
            EMERGE&apos;27 Registrations &amp; Payment Screenshots
          </h2>
          <p className="text-xs text-white/45 mt-0.5">
            EMERGE&apos;27 individual registrations and archived records with private signed screenshot previews.
          </p>
        </div>

        <button
          onClick={fetchRegistrations}
          disabled={loading}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs font-semibold text-white/80 transition-all cursor-pointer disabled:opacity-50 self-start sm:self-auto"
        >
          <RefreshCw size={13} className={loading ? 'animate-spin' : ''} />
          <span>{loading ? 'Loading...' : 'Refresh'}</span>
        </button>
      </div>

      {/* Summary & Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: 'all', label: `All (${counts.total})` },
              { id: 'individual', label: `Individual (${counts.individual})` },
              { id: 'team', label: `Team (${counts.team})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilterType(tab.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                filterType === tab.id
                  ? 'bg-sky-500/15 text-sky-400 border-sky-500/30'
                  : 'bg-white/[0.02] text-white/50 border-white/[0.06] hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
          <span className="text-[11px] text-emerald-400/80 px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
            {counts.withScreenshot} screenshots available
          </span>
        </div>

        <div className="relative w-full md:w-72">
          <Search
            size={14}
            className="text-white/35 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search name, email, pass ID, UTR..."
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-white placeholder-white/35 focus:outline-none focus:border-sky-500/50"
          />
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div className="p-3.5 rounded-2xl bg-red-500/10 border border-red-500/25 flex items-start gap-2.5 text-xs text-red-300">
          <AlertCircle size={15} className="shrink-0 mt-0.5 text-red-400" />
          <div>
            <p className="font-semibold">Unable to load registrations</p>
            <p className="text-red-300/80 mt-0.5">
              {error} (Ensure the backend server is running at{' '}
              <code>{import.meta.env.VITE_BACKEND_URL ?? 'http://localhost:5000'}</code>.)
            </p>
          </div>
        </div>
      )}

      {/* Table */}
      {!error && (
        <div className="overflow-x-auto rounded-2xl border border-white/[0.06]">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-white/[0.03] text-white/45 uppercase tracking-wider text-[10px] border-b border-white/[0.06]">
                <th className="py-3 px-4">Participant / Leader</th>
                <th className="py-3 px-4">Type &amp; ID</th>
                <th className="py-3 px-4">Academics</th>
                <th className="py-3 px-4">Transaction</th>
                <th className="py-3 px-4 text-right">Screenshot</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {loading && registrations.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-white/40">
                    Loading registrations...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-white/40">
                    No matching registrations found.
                  </td>
                </tr>
              ) : (
                filtered.map((reg) => (
                  <tr
                    key={`${reg.source_table}-${reg.source_id}`}
                    className="hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-white">{reg.full_name}</p>
                      <p className="text-[11px] text-white/50">{reg.email}</p>
                      <p className="text-[11px] text-white/35">{reg.phone}</p>
                    </td>

                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold border ${
                          reg.registration_type === 'team'
                            ? 'bg-violet-500/15 text-violet-300 border-violet-500/25'
                            : 'bg-sky-500/15 text-sky-300 border-sky-500/25'
                        }`}
                      >
                        {reg.registration_type === 'team' ? (
                          <Users size={10} />
                        ) : (
                          <User size={10} />
                        )}
                        {reg.registration_type}
                      </span>
                      {reg.registration_id && (
                        <p className="font-mono text-[11px] text-sky-300 mt-1">
                          {reg.registration_id}
                        </p>
                      )}
                      {reg.team_name && (
                        <p className="text-[11px] text-violet-300 mt-1 font-medium">
                          Team: {reg.team_name}
                        </p>
                      )}
                    </td>

                    <td className="py-3.5 px-4">
                      <p className="text-white/80">
                        {reg.branch} • {reg.year_of_study}
                      </p>
                      {reg.college_name && (
                        <p className="text-[11px] text-white/45 truncate max-w-[180px]">
                          {reg.college_name}
                        </p>
                      )}
                      {reg.selected_track && (
                        <p className="text-[10px] text-amber-300/80 mt-0.5 truncate max-w-[180px]">
                          {reg.selected_track}
                        </p>
                      )}
                    </td>

                    <td className="py-3.5 px-4 font-mono">
                      <p className="text-white/85">{reg.transaction_id}</p>
                      <div className="flex items-center gap-2 mt-1">
                        {reg.payment_amount != null && (
                          <span className="text-[11px] text-emerald-400">
                            ₹{reg.payment_amount}
                          </span>
                        )}
                        {reg.payment_status && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/5 text-white/60 uppercase">
                            {reg.payment_status}
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      {reg.screenshot_signed_url ? (
                        <button
                          onClick={() => openModal(reg)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/30 text-sky-300 text-[11px] font-semibold transition-all cursor-pointer"
                        >
                          <ImageIcon size={13} />
                          <span>View Screenshot</span>
                        </button>
                      ) : (
                        <span className="text-[11px] text-white/30">
                          {reg.payment_proof && reg.payment_proof !== 'not_provided'
                            ? 'Unavailable'
                            : 'No screenshot'}
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Screenshot Preview Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-2xl rounded-3xl bg-[#071022] border border-white/15 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
              <div>
                <h3 className="text-sm font-bold text-white">
                  Payment Proof — {selected.full_name}
                </h3>
                <p className="text-[11px] font-mono text-white/50 mt-0.5">
                  {selected.registration_id ?? selected.team_name ?? selected.source_id} • UTR:{' '}
                  <span className="text-sky-300">{selected.transaction_id}</span>
                </p>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white cursor-pointer"
                aria-label="Close preview"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div className="rounded-2xl bg-black/40 border border-white/10 p-3 flex items-center justify-center min-h-[260px] max-h-[65vh] overflow-auto">
                {selected.screenshot_signed_url && !imageLoadError ? (
                  <img
                    src={selected.screenshot_signed_url}
                    alt={`Payment screenshot for ${selected.full_name}`}
                    onError={() => setImageLoadError(true)}
                    className="max-h-[60vh] w-auto rounded-xl object-contain"
                  />
                ) : (
                  <div className="text-center text-xs text-white/45 space-y-1">
                    <AlertCircle size={20} className="mx-auto text-amber-400" />
                    <p>Could not load screenshot preview.</p>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-white/60">
                <div>
                  <span>{selected.email}</span> • <span>{selected.phone}</span>
                  {selected.team_name && (
                    <span className="ml-2 text-violet-300">
                      • Team: {selected.team_name}
                    </span>
                  )}
                </div>
                {selected.screenshot_signed_url && (
                  <a
                    href={selected.screenshot_signed_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/30 text-sky-300 font-semibold"
                  >
                    <span>Open Full Size</span>
                    <ExternalLink size={12} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
