import React, { useEffect, useState, useCallback } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  CloudUpload,
  FileText,
  Share2,
  BarChart2,
  Disc3,
  LayoutGrid,
  BarChart3,
  Wallet,
  User,
  Play,
  Users,
  CheckCircle2,
  Trash2,
  Loader2,
  Music,
  Image as ImageIcon,
  RefreshCw,
  Lock,
} from 'lucide-react';
import { FutureLabLogo } from '../components/BrandAssets';
import { PartnerBanner } from '../components/PartnerBanner';
import { HeroEffects } from '../components/HeroEffects';
import { Reveal } from '../components/Reveal';
import { api } from '../lib/api';
import { useAuth } from '../context/AuthContext';

const ALL_PLATFORMS = [
  'Spotify',
  'Apple Music',
  'YouTube Music',
  'Instagram & TikTok',
  'JioSaavn',
  'Amazon Music',
];

function formatCompactNumber(n) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return String(n);
}

export const DistributePage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [createdRelease, setCreatedRelease] = useState(null);
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState(user?.fullName || '');
  const [artistEmail, setArtistEmail] = useState(user?.email || '');
  const [releaseType, setReleaseType] = useState('Single');
  const [genre, setGenre] = useState('Pop / Indie');
  const [releaseDate, setReleaseDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [language, setLanguage] = useState('English');
  const [labelName, setLabelName] = useState('Future Lab Studio');
  const [composer, setComposer] = useState('');
  const [platforms, setPlatforms] = useState(ALL_PLATFORMS.slice(0, 4));
  const [audioFile, setAudioFile] = useState(null);
  const [artworkFile, setArtworkFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user?.fullName && !artist) {
      setArtist(user.fullName);
    }
    if (user?.email) {
      setArtistEmail(user.email);
    }
  }, [user, artist]);

  const togglePlatform = (name) => {
    setPlatforms((prev) =>
      prev.includes(name) ? prev.filter((p) => p !== name) : [...prev, name]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/signin', { state: { from: '/music-distribution/distribute' } });
      return;
    }
    if (!title.trim() || !artist.trim()) return;
    setError('');
    setSubmitting(true);
    try {
      const res = await api.createRelease({
        title: title.trim(),
        artistName: artist.trim(),
        artistEmail: user.email,
        releaseType,
        genre,
        releaseDate,
        language,
        labelName: labelName.trim(),
        composer: composer.trim(),
        platforms,
        audioFile,
        artworkFile,
      });
      setCreatedRelease(res.release);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to submit release.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white">
      <section className="relative bg-[#070507] overflow-hidden min-h-[290px] flex items-center">
        <img
          src="/images/studio-banner.jpg"
          alt="Studio banner"
          className="absolute inset-0 w-full h-full object-cover object-right opacity-85 animate-fls-bg-pan"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(6,5,7,0.96) 0%, rgba(12,6,11,0.82) 52%, rgba(88,10,44,0.22) 100%)',
          }}
        />
        <HeroEffects />
        <div className="relative z-10 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
          <span className="inline-block px-3 py-1 rounded-full bg-[#ee1f71]/20 border border-[#ee1f71]/50 text-[#ff6aa5] text-xs font-bold uppercase tracking-wider mb-3 animate-fls-fade-up">
            Music Distribution
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight animate-fls-line">
            Distribute{' '}
            <span className="bg-gradient-to-r from-[#ff3b88] via-[#ff8dc0] to-[#ee1f71] bg-clip-text text-transparent animate-fls-text-shimmer">
              Your Music
            </span>
          </h1>
          <p className="mt-3 text-white/80 max-w-xl text-sm sm:text-base animate-fls-fade-up" style={{ animationDelay: '120ms' }}>
            Release your tracks globally across 100+ platforms including Spotify,
            Apple Music, YouTube Music, JioSaavn, Instagram Reels &amp; TikTok.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <Reveal>
          <div className="fls-soft-card rounded-2xl p-6 sm:p-10 shadow-sm">
            {createdRelease ? (
              <div className="text-center py-6 animate-fls-fade-up">
                <CheckCircle2 className="w-14 h-14 text-[#ee1f71] mx-auto mb-4" />
                <h2 className="text-2xl font-extrabold text-[#111111]">
                  Release Submitted &amp; Queued!
                </h2>
                <p className="mt-2 text-sm text-[#4a4a55] max-w-md mx-auto">
                  &ldquo;{createdRelease.title}&rdquo; by {createdRelease.artistName} (
                  {createdRelease.releaseType} • {createdRelease.genre}) has been added to
                  your Artist Dashboard.
                </p>

                <div className="mt-5 inline-flex flex-wrap justify-center gap-4 rounded-xl bg-white border border-[#edd2df] px-5 py-3 text-xs text-[#33333d]">
                  <span><strong>ISRC:</strong> {createdRelease.isrc}</span>
                  <span><strong>UPC:</strong> {createdRelease.upc}</span>
                  <span>
                    <strong>Status:</strong>{' '}
                    <span className="text-[#ee1f71] font-bold">{createdRelease.status}</span>
                  </span>
                </div>

                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <Link
                    to="/music-distribution/dashboard"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white fls-gradient-btn"
                  >
                    <span>View Your Artist Dashboard</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setCreatedRelease(null);
                      setTitle('');
                      setComposer('');
                      setAudioFile(null);
                      setArtworkFile(null);
                    }}
                    className="px-6 py-3 rounded-full text-sm font-semibold border border-[#ee1f71]/40 text-[#ee1f71] hover:bg-[#ee1f71]/5 cursor-pointer"
                  >
                    Submit Another Track
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h2 className="text-2xl font-extrabold text-[#111111]">
                    New Release Submission
                  </h2>
                  <p className="text-sm text-[#555562] mt-1">
                    Submit your track details, audio file, and cover artwork to publish worldwide.
                  </p>
                </div>

                {!user && (
                  <div className="rounded-xl bg-white border border-[#ee1f71]/35 px-4 py-3 text-xs sm:text-sm text-[#33333d] flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 font-medium">
                      <Lock className="w-4 h-4 text-[#ee1f71] shrink-0" />
                      Sign in first so your release appears on your personal Artist Dashboard.
                    </span>
                    <Link
                      to="/signin"
                      state={{ from: '/music-distribution/distribute' }}
                      className="px-4 py-1.5 rounded-full text-xs font-semibold text-white fls-gradient-btn"
                    >
                      Sign In →
                    </Link>
                  </div>
                )}

                {error && (
                  <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-2.5 text-xs text-rose-700 font-medium">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#33333d] mb-1.5">
                      Release Title *
                    </label>
                    <input
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g. Midnight Echoes"
                      className="w-full rounded-xl bg-white border border-[#e6cad7] px-4 py-3 text-sm focus:outline-none focus:border-[#ee1f71]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#33333d] mb-1.5">
                      Primary Artist *
                    </label>
                    <input
                      required
                      value={artist}
                      onChange={(e) => setArtist(e.target.value)}
                      placeholder="e.g. Arjun Mehta"
                      className="w-full rounded-xl bg-white border border-[#e6cad7] px-4 py-3 text-sm focus:outline-none focus:border-[#ee1f71]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#33333d] mb-1.5">
                      Artist Account Email
                    </label>
                    <input
                      type="email"
                      readOnly={Boolean(user?.email)}
                      value={artistEmail}
                      onChange={(e) => setArtistEmail(e.target.value)}
                      placeholder="Sign in to link your account"
                      className="w-full rounded-xl bg-white/80 border border-[#e6cad7] px-4 py-3 text-sm text-[#4a4a55] focus:outline-none focus:border-[#ee1f71]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#33333d] mb-1.5">
                      Release Format
                    </label>
                    <select
                      value={releaseType}
                      onChange={(e) => setReleaseType(e.target.value)}
                      className="w-full rounded-xl bg-white border border-[#e6cad7] px-4 py-3 text-sm focus:outline-none focus:border-[#ee1f71]"
                    >
                      <option>Single</option>
                      <option>EP (2-6 Tracks)</option>
                      <option>Album (7+ Tracks)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#33333d] mb-1.5">
                      Primary Genre
                    </label>
                    <select
                      value={genre}
                      onChange={(e) => setGenre(e.target.value)}
                      className="w-full rounded-xl bg-white border border-[#e6cad7] px-4 py-3 text-sm focus:outline-none focus:border-[#ee1f71]"
                    >
                      <option>Pop / Indie</option>
                      <option>Hip-Hop / Rap</option>
                      <option>Electronic / EDM</option>
                      <option>Bollywood / Regional</option>
                      <option>Acoustic / Singer-Songwriter</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#33333d] mb-1.5">
                      Release Date
                    </label>
                    <input
                      type="date"
                      value={releaseDate}
                      onChange={(e) => setReleaseDate(e.target.value)}
                      className="w-full rounded-xl bg-white border border-[#e6cad7] px-4 py-3 text-sm focus:outline-none focus:border-[#ee1f71]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#33333d] mb-1.5">
                      Language
                    </label>
                    <select
                      value={language}
                      onChange={(e) => setLanguage(e.target.value)}
                      className="w-full rounded-xl bg-white border border-[#e6cad7] px-4 py-3 text-sm focus:outline-none focus:border-[#ee1f71]"
                    >
                      <option>English</option>
                      <option>Hindi</option>
                      <option>Punjabi</option>
                      <option>Instrumental</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#33333d] mb-1.5">
                      Record Label
                    </label>
                    <input
                      value={labelName}
                      onChange={(e) => setLabelName(e.target.value)}
                      placeholder="Future Lab Studio"
                      className="w-full rounded-xl bg-white border border-[#e6cad7] px-4 py-3 text-sm focus:outline-none focus:border-[#ee1f71]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#33333d] mb-1.5">
                      Composer / Credits
                    </label>
                    <input
                      value={composer}
                      onChange={(e) => setComposer(e.target.value)}
                      placeholder="Producer, Lyricist, Composer"
                      className="w-full rounded-xl bg-white border border-[#e6cad7] px-4 py-3 text-sm focus:outline-none focus:border-[#ee1f71]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#33333d] mb-2">
                    Target Streaming Platforms
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {ALL_PLATFORMS.map((p) => {
                      const selected = platforms.includes(p);
                      return (
                        <button
                          key={p}
                          type="button"
                          onClick={() => togglePlatform(p)}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                            selected
                              ? 'bg-[#ee1f71] border-[#ee1f71] text-white shadow-sm'
                              : 'bg-white border-[#e6cad7] text-[#4a4a55] hover:border-[#ee1f71]/60'
                          }`}
                        >
                          {p}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <label className="group flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#e6cad7] bg-white px-4 py-5 text-center cursor-pointer hover:border-[#ee1f71] transition-colors">
                    <Music className="w-6 h-6 text-[#ee1f71] mb-2 group-hover:scale-110 transition-transform" />
                    <span className="text-xs font-bold text-[#111111]">
                      {audioFile ? audioFile.name : 'Upload Audio File (.wav, .mp3, .flac)'}
                    </span>
                    <span className="text-[11px] text-[#646473] mt-1">
                      {audioFile
                        ? `${(audioFile.size / (1024 * 1024)).toFixed(2)} MB`
                        : 'Lossless WAV/FLAC or MP3 master'}
                    </span>
                    <input
                      type="file"
                      accept="audio/*,.wav,.mp3,.flac"
                      onChange={(e) => setAudioFile(e.target.files?.[0] || null)}
                      className="hidden"
                    />
                  </label>

                  <label className="group flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#e6cad7] bg-white px-4 py-5 text-center cursor-pointer hover:border-[#ee1f71] transition-colors">
                    <ImageIcon className="w-6 h-6 text-[#ee1f71] mb-2 group-hover:scale-110 transition-transform" />
                    <span className="text-xs font-bold text-[#111111]">
                      {artworkFile ? artworkFile.name : 'Upload Cover Artwork (.jpg, .png)'}
                    </span>
                    <span className="text-[11px] text-[#646473] mt-1">
                      {artworkFile
                        ? `${(artworkFile.size / 1024).toFixed(0)} KB`
                        : 'Recommended 3000×3000px'}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setArtworkFile(e.target.files?.[0] || null)}
                      className="hidden"
                    />
                  </label>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-[#646473]">
                    ISRC &amp; UPC codes generated automatically upon submission.
                  </span>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold text-white fls-gradient-btn cursor-pointer disabled:opacity-60"
                  >
                    {submitting ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <>
                        <span>{user ? 'Distribute Release' : 'Sign In & Distribute'}</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </section>
    </div>
  );
};

export const ArtistDashboardPage = () => {
  const { user, loading: authLoading, signOut } = useAuth();
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [releases, setReleases] = useState([]);
  const [totals, setTotals] = useState({
    totalStreams: 0,
    totalListeners: 0,
    totalEarningsInr: 0,
  });
  const [loading, setLoading] = useState(true);

  const userEmail = user?.email || '';

  const loadReleases = useCallback(async (silent = false) => {
    if (!userEmail) return;
    if (!silent) setLoading(true);
    try {
      const res = await api.getReleases();
      setReleases(res.releases);
      setTotals({
        totalStreams: res.totalStreams,
        totalListeners: res.totalListeners,
        totalEarningsInr: res.totalEarningsInr,
      });
    } catch {
      // Keep current state
    } finally {
      if (!silent) setLoading(false);
    }
  }, [userEmail]);

  useEffect(() => {
    if (!userEmail) return undefined;
    loadReleases(false);
    // Auto-refresh every 15s so admin updates from Google Sheet reflect automatically
    const timer = window.setInterval(() => loadReleases(true), 15000);
    return () => window.clearInterval(timer);
  }, [userEmail, loadReleases]);

  if (!authLoading && !user) {
    return <Navigate to="/signin" state={{ from: '/music-distribution/dashboard' }} replace />;
  }

  const handleDelete = async (id) => {
    try {
      await api.deleteRelease(id);
      await loadReleases();
    } catch {
      // ignore
    }
  };

  const tabs = [
    { name: 'Dashboard', icon: LayoutGrid },
    { name: 'Releases', icon: Disc3 },
    { name: 'Analytics', icon: BarChart3 },
    { name: 'Earnings', icon: Wallet },
    { name: 'Profile', icon: User },
  ];

  return (
    <div className="bg-[#0b090d] text-white min-h-[calc(100vh-140px)] py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">
              Artist <span className="text-[#ff3b88]">Dashboard</span>
            </h1>
            <p className="text-sm text-white/65 mt-1">
              Signed in as <span className="text-white font-semibold">{user?.fullName}</span> ({user?.email})
            </p>
          </div>
          <div className="flex items-center gap-3 self-start">
            <button
              type="button"
              onClick={signOut}
              className="px-5 py-2.5 rounded-full text-sm font-semibold text-white/90 border border-white/25 hover:bg-white/10 transition-colors cursor-pointer"
            >
              Sign Out
            </button>
            <Link
              to="/music-distribution/distribute"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold text-white fls-gradient-btn"
            >
              <span>+ New Release</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#130e15] overflow-hidden grid grid-cols-1 md:grid-cols-12 shadow-2xl">
          <aside className="md:col-span-3 border-b md:border-b-0 md:border-r border-white/10 p-5 bg-[#0e0b10]">
            <div className="mb-6 scale-90 origin-left">
              <FutureLabLogo />
            </div>
            <div className="space-y-1.5">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.name;
                return (
                  <button
                    key={tab.name}
                    type="button"
                    onClick={() => setActiveTab(tab.name)}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#ee1f71] text-white'
                        : 'text-white/65 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.name}</span>
                  </button>
                );
              })}
            </div>
          </aside>

          <div key={activeTab} className="md:col-span-9 p-6 sm:p-8 space-y-6 animate-fls-fade-up">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-bold">{activeTab} Overview</h2>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => loadReleases(false)}
                  disabled={loading}
                  className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold cursor-pointer transition-colors"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                  Refresh Stats
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-xl bg-white/5 border border-white/10 p-4 flex items-center gap-3.5 hover:border-[#ee1f71]/50 hover:-translate-y-0.5 transition-all duration-200">
                <div className="w-11 h-11 rounded-full bg-[#ee1f71]/25 flex items-center justify-center">
                  <Play className="w-5 h-5 text-[#ff4b93] fill-[#ff4b93]" />
                </div>
                <div>
                  <div className="text-2xl font-extrabold">{formatCompactNumber(totals.totalStreams)}</div>
                  <div className="text-xs text-white/60">Total Streams</div>
                </div>
              </div>
              <div className="rounded-xl bg-white/5 border border-white/10 p-4 flex items-center gap-3.5 hover:border-[#ee1f71]/50 hover:-translate-y-0.5 transition-all duration-200">
                <div className="w-11 h-11 rounded-full bg-[#ee1f71]/25 flex items-center justify-center">
                  <Users className="w-5 h-5 text-[#ff4b93]" />
                </div>
                <div>
                  <div className="text-2xl font-extrabold">{formatCompactNumber(totals.totalListeners)}</div>
                  <div className="text-xs text-white/60">Monthly Listeners</div>
                </div>
              </div>
              <div className="rounded-xl bg-white/5 border border-white/10 p-4 flex items-center gap-3.5 hover:border-[#ee1f71]/50 hover:-translate-y-0.5 transition-all duration-200">
                <div className="w-11 h-11 rounded-full bg-[#ee1f71]/25 flex items-center justify-center">
                  <span className="text-lg font-extrabold text-[#ff4b93]">₹</span>
                </div>
                <div>
                  <div className="text-2xl font-extrabold">₹{totals.totalEarningsInr.toLocaleString('en-IN')}</div>
                  <div className="text-xs text-white/60">Total Earnings</div>
                </div>
              </div>
            </div>

            {activeTab === 'Profile' ? (
              <div className="rounded-xl bg-white/[0.03] border border-white/10 p-6 space-y-3 text-sm">
                <div className="font-bold text-base">Artist Account</div>
                <div className="text-white/75">
                  Name: <span className="text-white font-semibold">{user?.fullName}</span>
                </div>
                <div className="text-white/75">
                  Email: <span className="text-white font-semibold">{user?.email}</span>
                </div>
              </div>
            ) : (
              <>
                <div className="rounded-xl bg-white/[0.03] border border-white/10 p-5">
                  <div className="text-sm font-semibold text-white/85 mb-3">
                    Streaming Growth (Last 6 Months)
                  </div>
                  <svg viewBox="0 0 600 160" className="w-full h-40 overflow-visible">
                    <defs>
                      <linearGradient id="dashGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#ee1f71" stopOpacity="0.55" />
                        <stop offset="100%" stopColor="#ee1f71" stopOpacity="0.02" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0,135 C65,125 110,95 160,100 C215,105 260,72 315,76 C375,80 420,42 480,48 C535,54 570,22 600,18 L600,160 L0,160 Z"
                      fill="url(#dashGrad)"
                    />
                    <path
                      d="M0,135 C65,125 110,95 160,100 C215,105 260,72 315,76 C375,80 420,42 480,48 C535,54 570,22 600,18"
                      fill="none"
                      stroke="#ff3d8b"
                      strokeWidth="3"
                      className="animate-fls-draw"
                    />
                  </svg>
                </div>

                <div className="rounded-xl bg-white/[0.03] border border-white/10 overflow-hidden">
                  <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between">
                    <span className="text-sm font-bold">Your Releases ({releases.length})</span>
                    {loading && <Loader2 className="w-4 h-4 animate-spin text-[#ff4b93]" />}
                  </div>
                  {releases.length === 0 && !loading ? (
                    <div className="px-5 py-10 text-center text-sm text-white/60">
                      You have no releases yet.{' '}
                      <Link to="/music-distribution/distribute" className="text-[#ff579a] font-semibold hover:underline">
                        Distribute your first track →
                      </Link>
                    </div>
                  ) : (
                    <div className="divide-y divide-white/10">
                      {releases.map((rel) => (
                        <div key={rel.id} className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 text-sm">
                          <div>
                            <div className="font-semibold">{rel.title}</div>
                            <div className="text-[11px] text-white/50">
                              {rel.artistName} • {rel.releaseType} • {rel.language || 'English'} • ISRC: {rel.isrc}
                            </div>
                          </div>
                          <div className="flex items-center gap-4 sm:gap-6 text-xs sm:text-sm text-white/75">
                            <span>{formatCompactNumber(rel.streams)} streams</span>
                            <span>{rel.storesCount} DSPs</span>
                            <span className={`font-semibold ${rel.status === 'Live' ? 'text-emerald-400' : 'text-amber-300'}`}>
                              {rel.status}
                            </span>
                            <span className="font-bold text-white">₹{rel.earningsInr.toLocaleString('en-IN')}</span>
                            <button
                              type="button"
                              title="Delete release"
                              onClick={() => handleDelete(rel.id)}
                              className="p-1.5 rounded-lg text-white/40 hover:text-rose-400 hover:bg-white/5 transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const STEPS = [
  { num: '01', title: 'Upload Your Music', desc: 'Upload lossless WAV/FLAC audio and high-resolution cover artwork in minutes.', icon: CloudUpload },
  { num: '02', title: 'Add Release Details', desc: 'Set release dates, credits, lyrics, and genre metadata with automatic ISRC/UPC support.', icon: FileText },
  { num: '03', title: 'Distribute Globally', desc: 'We deliver your release to Spotify, Apple Music, YouTube Music, Instagram, TikTok, and 100+ stores.', icon: Share2 },
  { num: '04', title: 'Track Performance', desc: 'Monitor daily streams, listener demographics, and playlist placements in your Artist Dashboard.', icon: BarChart2 },
];

export const HowItWorksPage = () => (
  <div className="bg-white overflow-x-clip">
    <section className="relative bg-[#070507] overflow-hidden min-h-[290px] flex items-center">
      <img src="/images/studio-banner.jpg" alt="Studio microphone" className="absolute inset-0 w-full h-full object-cover object-right opacity-85 animate-fls-bg-pan" />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, rgba(6,5,7,0.96) 0%, rgba(12,6,11,0.82) 52%, rgba(88,10,44,0.22) 100%)' }} />
      <HeroEffects />
      <div className="relative z-10 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight animate-fls-line">
          How It{' '}
          <span className="bg-gradient-to-r from-[#ff3b88] via-[#ff8dc0] to-[#ee1f71] bg-clip-text text-transparent animate-fls-text-shimmer">
            Works
          </span>
        </h1>
        <p className="mt-3 text-white/80 max-w-xl text-sm sm:text-base animate-fls-fade-up" style={{ animationDelay: '120ms' }}>
          From studio master to 100+ global streaming platforms in five simple steps.
        </p>
      </div>
    </section>

    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 gap-6">
      {STEPS.map((s, idx) => {
        const Icon = s.icon;
        return (
          <Reveal key={s.num} delay={idx * 90}>
            <div className="group fls-soft-card rounded-2xl p-7 flex items-start gap-5 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full">
              <div className="w-16 h-16 rounded-2xl fls-icon-squircle flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
                <Icon className="w-7 h-7 text-[#ee1f71]" />
              </div>
              <div>
                <span className="text-xs font-extrabold text-[#ee1f71] tracking-widest">STEP {s.num}</span>
                <h2 className="text-xl font-extrabold text-[#111111] mt-0.5">{s.title}</h2>
                <p className="mt-2 text-sm text-[#4a4a55] leading-relaxed">{s.desc}</p>
              </div>
            </div>
          </Reveal>
        );
      })}
    </section>

    <PartnerBanner titleStart="Ready to" titleHighlight="Release?" subtitle="Join 50+ artists and creators distributing worldwide with Future Lab Studio." />
  </div>
);
