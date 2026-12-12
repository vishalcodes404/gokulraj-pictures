'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  FaHome,
  FaCamera,
  FaBuilding,
  FaEnvelope,
  FaPlus,
  FaTrash,
  FaArrowUp,
  FaArrowDown,
  FaSignOutAlt,
  FaExternalLinkAlt,
  FaUndo,
  FaCheck,
  FaLock,
  FaUpload,
  FaFilm,
  FaInstagram,
  FaVideo,
  FaImages,
} from 'react-icons/fa';
import {
  DEFAULT_SITE_DATA,
  getInquiries,
  getSiteData,
  resetSiteData,
  saveInquiries,
  saveSiteData,
  subscribeStore,
  type CoupleItem,
  type InquiryItem,
  type SiteData,
  type StudioCategoryItem,
} from '@/src/lib/siteStore';
import { saveMediaFile, useResolvedMediaUrl } from '@/src/lib/mediaDb';
import { ResolvedImg } from '@/src/components/ui/ResolvedMedia';

const ADMIN_EMAIL = 'gokulrajpictures@admin.in';
const ADMIN_PASS = 'Gokul@1994';
const AUTH_KEY = 'gp_admin_auth_v1';

type AdminTab = 'home' | 'our-work' | 'studio-space' | 'inquiries';

function ImageField({
  label,
  value,
  onChange,
  onDelete,
  onError,
}: {
  label?: string;
  value: string;
  onChange: (val: string) => void;
  onDelete?: () => void;
  onError?: (msg: string) => void;
}) {
  const [uploading, setUploading] = useState(false);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const idbUrl = await saveMediaFile(file, 'image');
      onChange(idbUrl);
    } catch (err) {
      onError?.(err instanceof Error ? err.message : 'Failed to upload photo');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-2">
      {label && (
        <div className="flex items-center justify-between">
          <label className="block text-[10px] tracking-[0.2em] uppercase font-semibold text-[#555555]">
            {label}
          </label>
          <span className="text-[9px] tracking-[0.12em] uppercase text-[#888888]">
            Max 50 MB • Original Quality
          </span>
        </div>
      )}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <div className="w-16 h-16 rounded-xl overflow-hidden border border-black/10 bg-[#F3F2EE] shrink-0 flex items-center justify-center">
          {value ? (
            <ResolvedImg src={value} alt="Preview" className="w-full h-full object-cover" />
          ) : (
            <span className="text-[9px] text-[#999999] uppercase">None</span>
          )}
        </div>
        <div className="flex-1 w-full flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={value.startsWith('idb://') ? 'Uploaded Original Photo (Exact Quality)' : value}
            readOnly={value.startsWith('idb://')}
            onChange={(e) => onChange(e.target.value)}
            placeholder="/images/... or https://..."
            className="flex-1 px-3 py-2 rounded-xl border border-black/15 bg-white text-xs text-[#111111] focus:outline-none focus:border-[#B8860B]"
          />
          <label className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-black/15 bg-[#FAFAFA] hover:bg-[#111111] hover:text-white text-[10px] tracking-[0.15em] uppercase font-semibold cursor-pointer transition-colors shrink-0">
            <FaUpload size={10} />
            <span>{uploading ? 'Saving...' : 'Upload'}</span>
            <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
          </label>
          {onDelete && (
            <button
              type="button"
              onClick={onDelete}
              className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl border border-red-200 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white text-[10px] tracking-[0.15em] uppercase font-semibold cursor-pointer transition-colors shrink-0"
              title="Remove image"
            >
              <FaTrash size={10} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function VideoField({
  label,
  value,
  onChange,
  onDelete,
  onError,
}: {
  label?: string;
  value: string;
  onChange: (val: string) => void;
  onDelete?: () => void;
  onError?: (msg: string) => void;
}) {
  const [uploading, setUploading] = useState(false);
  const resolvedVideo = useResolvedMediaUrl(value);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const idbUrl = await saveMediaFile(file, 'video');
      onChange(idbUrl);
    } catch (err) {
      onError?.(err instanceof Error ? err.message : 'Failed to upload video');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-2.5">
      {label && (
        <div className="flex items-center justify-between">
          <label className="block text-[10px] tracking-[0.2em] uppercase font-semibold text-[#555555]">
            {label}
          </label>
          <span className="text-[9px] tracking-[0.12em] uppercase text-[#888888]">
            Max 100 MB • Original Quality
          </span>
        </div>
      )}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <div className="w-28 h-16 rounded-xl overflow-hidden border border-black/10 bg-[#111111] shrink-0 flex items-center justify-center">
          {resolvedVideo ? (
            <video src={resolvedVideo} muted playsInline className="w-full h-full object-cover" />
          ) : (
            <FaVideo className="text-white/30" size={18} />
          )}
        </div>
        <div className="flex-1 w-full flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={value.startsWith('idb://') ? 'Uploaded Original Video (Exact Quality)' : value}
            readOnly={value.startsWith('idb://')}
            onChange={(e) => onChange(e.target.value)}
            placeholder="/videos/... or https://..."
            className="flex-1 px-3 py-2 rounded-xl border border-black/15 bg-white text-xs text-[#111111] focus:outline-none focus:border-[#B8860B]"
          />
          <label className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-black/15 bg-[#FAFAFA] hover:bg-[#111111] hover:text-white text-[10px] tracking-[0.15em] uppercase font-semibold cursor-pointer transition-colors shrink-0">
            <FaUpload size={10} />
            <span>{uploading ? 'Saving...' : 'Upload Video'}</span>
            <input type="file" accept="video/*" onChange={handleFile} className="hidden" />
          </label>
          {onDelete && (
            <button
              type="button"
              onClick={onDelete}
              className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl border border-red-200 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white text-[10px] tracking-[0.15em] uppercase font-semibold cursor-pointer transition-colors shrink-0"
              title="Delete video"
            >
              <FaTrash size={10} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AdminPage() {
  const [mounted, setMounted] = useState(false);
  const [isAuthed, setIsAuthed] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState<AdminTab>('home');
  const [siteData, setSiteData] = useState<SiteData>(DEFAULT_SITE_DATA);
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [toast, setToast] = useState<{ msg: string; isError?: boolean } | null>(null);
  const [selectedCoupleId, setSelectedCoupleId] = useState<string>('dharan-sree');

  useEffect(() => {
    setMounted(true);
    if (localStorage.getItem(AUTH_KEY) === '1') {
      setIsAuthed(true);
    }
    const sync = () => {
      setSiteData(getSiteData());
      setInquiries(getInquiries());
    };
    sync();
    return subscribeStore(sync);
  }, []);

  const showToast = (msg: string, isError = false) => {
    setToast({ msg, isError });
    setTimeout(() => setToast(null), 2600);
  };

  const updateData = (updater: (prev: SiteData) => SiteData, msg = 'Changes saved') => {
    setSiteData((prev) => {
      const next = updater(prev);
      saveSiteData(next);
      return next;
    });
    showToast(msg);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim().toLowerCase() === ADMIN_EMAIL && password === ADMIN_PASS) {
      localStorage.setItem(AUTH_KEY, '1');
      setIsAuthed(true);
      setAuthError('');
    } else {
      setAuthError('Invalid admin email or password.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem(AUTH_KEY);
    setIsAuthed(false);
    setEmail('');
    setPassword('');
  };

  const handleReset = () => {
    const fresh = resetSiteData();
    setSiteData(fresh);
    showToast('Reset to default site content');
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-[#0B0B0C] flex items-center justify-center text-white text-xs tracking-[0.3em] uppercase">
        Loading Admin Studio...
      </div>
    );
  }

  // LOGIN SCREEN
  if (!isAuthed) {
    return (
      <div className="min-h-screen bg-[#0B0B0C] text-white flex items-center justify-center p-6">
        <div className="w-full max-w-md rounded-3xl border border-white/12 bg-[#141416] p-8 sm:p-10 shadow-2xl">
          <div className="flex flex-col items-center text-center mb-8">
            <div className="w-14 h-14 rounded-full overflow-hidden border border-[#FFBA00]/70 bg-[#FFBA00] mb-4 shadow-[0_0_30px_rgba(255,186,0,0.45)]">
              <img src="/images/logo.png" alt="Gokulraj Pictures" className="w-full h-full object-cover" />
            </div>
            <span className="text-[10px] tracking-[0.35em] text-[#E5C158] uppercase font-semibold mb-1">
              STUDIO CMS PORTAL
            </span>
            <h1 className="font-serif text-2xl sm:text-3xl tracking-[0.15em] uppercase font-light">
              Gokulraj Pictures
            </h1>
            <p className="text-xs text-white/50 mt-2">
              Sign in to manage Home, Our Work, Studio Space &amp; Inquiries
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-[10px] tracking-[0.25em] uppercase text-white/60 mb-2 font-medium">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="gokulrajpictures@admin.in"
                className="w-full px-4 py-3 rounded-xl border border-white/15 bg-black/50 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#FFBA00]"
              />
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.25em] uppercase text-white/60 mb-2 font-medium">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••"
                className="w-full px-4 py-3 rounded-xl border border-white/15 bg-black/50 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#FFBA00]"
              />
            </div>

            {authError && (
              <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-2.5 text-xs text-red-300">
                {authError}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-[#FFBA00] hover:bg-[#E5C158] text-black font-sans text-xs tracking-[0.25em] uppercase font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <FaLock size={11} />
              <span>Sign In to Admin</span>
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link
              href="/"
              className="text-[11px] tracking-[0.2em] uppercase text-white/50 hover:text-white transition-colors"
            >
              ← Back to Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const unreadCount = inquiries.filter((i) => i.status === 'new').length;
  const activeCouple =
    siteData.couples.find((c) => c.id === selectedCoupleId) || siteData.couples[0] || null;

  const updateCouple = (coupleId: string, updater: (c: CoupleItem) => CoupleItem) => {
    updateData((prev) => ({
      ...prev,
      couples: prev.couples.map((c) => (c.id === coupleId ? updater(c) : c)),
    }));
  };

  const updateStudioCat = (catId: string, updater: (c: StudioCategoryItem) => StudioCategoryItem) => {
    updateData((prev) => ({
      ...prev,
      studioCategories: prev.studioCategories.map((c) => (c.id === catId ? updater(c) : c)),
    }));
  };

  const navItems: {
    id: AdminTab;
    label: string;
    sub: string;
    icon: typeof FaHome;
    badge?: number;
  }[] = [
    { id: 'home', label: 'Home Page', sub: 'Hero, Vision, Slideshow', icon: FaHome },
    { id: 'our-work', label: 'Our Work', sub: 'Couples, Films, Reels', icon: FaCamera },
    { id: 'studio-space', label: 'Studio Space', sub: 'Categories & Shoots', icon: FaBuilding },
    {
      id: 'inquiries',
      label: 'Inquiries',
      sub: 'Contact Submissions',
      icon: FaEnvelope,
      badge: unreadCount,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F4F0] text-[#111111] flex flex-col lg:flex-row">
      {/* Desktop Obsidian Sidebar */}
      <aside className="hidden lg:flex lg:w-72 lg:flex-col lg:fixed lg:inset-y-0 bg-[#0B0B0C] text-white border-r border-white/10 z-30">
        <div className="p-6 border-b border-white/10 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-full overflow-hidden border border-[#FFBA00]/70 bg-[#FFBA00] shrink-0 shadow-[0_0_20px_rgba(255,186,0,0.35)]">
            <img src="/images/logo.png" alt="Logo" className="w-full h-full object-cover" />
          </div>
          <div>
            <span className="font-serif text-base tracking-[0.2em] uppercase font-medium block leading-tight">
              Gokulraj
            </span>
            <span className="text-[9px] tracking-[0.3em] text-[#E5C158] uppercase font-semibold">
              Admin Studio CMS
            </span>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
          {navItems.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center justify-between px-4 py-3.5 rounded-2xl text-left transition-all cursor-pointer ${
                  active
                    ? 'bg-white/10 text-white border border-[#FFBA00]/40 shadow-lg'
                    : 'text-white/65 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                      active ? 'bg-[#FFBA00] text-black' : 'bg-white/5 text-white/60'
                    }`}
                  >
                    <Icon size={13} />
                  </div>
                  <div>
                    <span className="text-xs tracking-[0.14em] uppercase font-semibold block">
                      {tab.label}
                    </span>
                    <span className="text-[10px] text-white/45 block">{tab.sub}</span>
                  </div>
                </div>
                {tab.badge ? (
                  <span className="px-2 py-0.5 rounded-full bg-[#FFBA00] text-black text-[10px] font-bold">
                    {tab.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-2">
          <Link
            href="/"
            target="_blank"
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-[10px] tracking-[0.2em] uppercase font-semibold transition-colors"
          >
            <span>View Live Site</span>
            <FaExternalLinkAlt size={9} />
          </Link>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-white/10 hover:bg-white/10 text-white/75 text-[10px] tracking-[0.15em] uppercase font-semibold cursor-pointer"
            >
              <FaUndo size={9} />
              <span>Reset</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-red-500/15 hover:bg-red-600 text-red-300 hover:text-white text-[10px] tracking-[0.15em] uppercase font-semibold cursor-pointer transition-colors"
            >
              <FaSignOutAlt size={10} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="lg:hidden sticky top-0 z-40 bg-[#0B0B0C] text-white border-b border-white/10">
        <div className="px-4 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full overflow-hidden border border-[#FFBA00] bg-[#FFBA00]">
              <img src="/images/logo.png" alt="Logo" className="w-full h-full object-cover" />
            </div>
            <span className="font-serif text-sm tracking-[0.18em] uppercase">Admin Studio</span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="px-3 py-1.5 rounded-full bg-white/10 text-[10px] tracking-[0.15em] uppercase font-semibold"
            >
              Live Site ↗
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="p-2 rounded-full bg-red-500/20 text-red-300 cursor-pointer"
              aria-label="Logout"
            >
              <FaSignOutAlt size={12} />
            </button>
          </div>
        </div>
        <div className="px-4 pb-3 flex gap-2 overflow-x-auto">
          {navItems.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[10px] tracking-[0.14em] uppercase font-semibold whitespace-nowrap cursor-pointer ${
                  active ? 'bg-[#FFBA00] text-black' : 'bg-white/10 text-white/75'
                }`}
              >
                <Icon size={11} />
                <span>{tab.label}</span>
                {tab.badge ? (
                  <span className="px-1.5 py-0.2 rounded-full bg-black text-[#FFBA00] text-[9px] font-bold">
                    {tab.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </header>

      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-50 px-5 py-3 rounded-full shadow-2xl border flex items-center gap-2 text-xs tracking-[0.15em] uppercase font-semibold ${
            toast.isError
              ? 'bg-red-600 text-white border-red-400'
              : 'bg-[#0B0B0C] text-white border-[#FFBA00]/50'
          }`}
        >
          <FaCheck className={toast.isError ? 'text-white' : 'text-[#FFBA00]'} size={12} />
          <span>{toast.msg}</span>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 lg:pl-72">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-8 space-y-8">
          {/* Overview KPI Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4">
            {[
              { label: 'Scrolling Photos', value: siteData.slideshowPhotos.length },
              { label: 'Couple Stories', value: siteData.couples.length },
              { label: 'Films & Reels', value: siteData.films.length + siteData.reels.length },
              { label: 'Studio Categories', value: siteData.studioCategories.length },
              { label: 'New Inquiries', value: unreadCount, highlight: unreadCount > 0 },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className={`rounded-2xl p-4 border bg-white shadow-xs ${
                  kpi.highlight ? 'border-[#FFBA00]' : 'border-black/8'
                }`}
              >
                <span className="text-[9px] tracking-[0.22em] uppercase text-[#777777] font-semibold block">
                  {kpi.label}
                </span>
                <span className="font-serif text-2xl sm:text-3xl text-[#111111] mt-1 block">
                  {kpi.value}
                </span>
              </div>
            ))}
          </div>

          {/* ========================================================= */}
          {/* TAB 1: HOME PAGE MANAGEMENT */}
          {/* ========================================================= */}
          {activeTab === 'home' && (
            <div className="space-y-8">
              {/* Hero Film & Title */}
              <section className="bg-white rounded-3xl border border-black/10 p-6 sm:p-8 shadow-xs space-y-6">
                <div className="border-b border-black/8 pb-4">
                  <span className="text-[10px] tracking-[0.3em] text-[#B8860B] uppercase font-semibold">
                    SECTION 01
                  </span>
                  <h2 className="font-serif text-xl sm:text-2xl uppercase tracking-[0.06em]">
                    Hero Film &amp; Brand Title
                  </h2>
                </div>

                <div className="space-y-5">
                  <div>
                    <label className="block text-[10px] tracking-[0.2em] uppercase font-semibold text-[#555555] mb-2">
                      Hero Title
                    </label>
                    <input
                      type="text"
                      value={siteData.heroTitle}
                      onChange={(e) =>
                        updateData((prev) => ({ ...prev, heroTitle: e.target.value }))
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-black/15 text-sm focus:outline-none focus:border-[#B8860B]"
                    />
                  </div>

                  <VideoField
                    label="Hero Background Video"
                    value={siteData.heroVideoUrl}
                    onChange={(val) =>
                      updateData((prev) => ({ ...prev, heroVideoUrl: val }), 'Hero video updated')
                    }
                    onDelete={() =>
                      updateData((prev) => ({ ...prev, heroVideoUrl: '' }), 'Hero video removed')
                    }
                    onError={(msg) => showToast(msg, true)}
                  />
                </div>
              </section>

              {/* THE VISION Section */}
              <section className="bg-white rounded-3xl border border-black/10 p-6 sm:p-8 shadow-xs space-y-6">
                <div className="border-b border-black/8 pb-4">
                  <span className="text-[10px] tracking-[0.3em] text-[#B8860B] uppercase font-semibold">
                    SECTION 02
                  </span>
                  <h2 className="font-serif text-xl sm:text-2xl uppercase tracking-[0.06em]">
                    The Vision Section &amp; Featured Photo
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[10px] tracking-[0.2em] uppercase font-semibold text-[#555555] mb-1.5">
                        Eyebrow Heading
                      </label>
                      <input
                        type="text"
                        value={siteData.vision.eyebrow}
                        onChange={(e) =>
                          updateData((prev) => ({
                            ...prev,
                            vision: { ...prev.vision, eyebrow: e.target.value },
                          }))
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-black/15 text-sm focus:outline-none focus:border-[#B8860B]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] tracking-[0.2em] uppercase font-semibold text-[#555555] mb-1.5">
                        Main Quote
                      </label>
                      <textarea
                        rows={2}
                        value={siteData.vision.quote}
                        onChange={(e) =>
                          updateData((prev) => ({
                            ...prev,
                            vision: { ...prev.vision, quote: e.target.value },
                          }))
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-black/15 text-sm focus:outline-none focus:border-[#B8860B]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] tracking-[0.2em] uppercase font-semibold text-[#555555] mb-1.5">
                        Description Paragraph
                      </label>
                      <textarea
                        rows={3}
                        value={siteData.vision.description}
                        onChange={(e) =>
                          updateData((prev) => ({
                            ...prev,
                            vision: { ...prev.vision, description: e.target.value },
                          }))
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-black/15 text-sm focus:outline-none focus:border-[#B8860B]"
                      />
                    </div>
                  </div>

                  <div className="space-y-5">
                    <ImageField
                      label="The Vision Featured Photo"
                      value={siteData.vision.image}
                      onChange={(val) =>
                        updateData((prev) => ({
                          ...prev,
                          vision: { ...prev.vision, image: val },
                        }))
                      }
                      onDelete={() =>
                        updateData(
                          (prev) => ({ ...prev, vision: { ...prev.vision, image: '' } }),
                          'Vision photo removed'
                        )
                      }
                      onError={(msg) => showToast(msg, true)}
                    />

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label className="block text-[10px] tracking-[0.2em] uppercase font-semibold text-[#555555]">
                          Vision Metrics ({siteData.vision.metrics.length})
                        </label>
                        <button
                          type="button"
                          onClick={() =>
                            updateData(
                              (prev) => ({
                                ...prev,
                                vision: {
                                  ...prev.vision,
                                  metrics: [
                                    ...prev.vision.metrics,
                                    { value: '100+', label: 'New Metric' },
                                  ],
                                },
                              }),
                              'Metric added'
                            )
                          }
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#111111] text-white text-[9px] uppercase tracking-[0.15em] font-semibold cursor-pointer"
                        >
                          <FaPlus size={8} />
                          <span>Add Metric</span>
                        </button>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        {siteData.vision.metrics.map((m, idx) => (
                          <div key={idx} className="p-3 rounded-xl bg-[#FAFAFA] border border-black/10 space-y-2 relative">
                            <button
                              type="button"
                              onClick={() =>
                                updateData(
                                  (prev) => ({
                                    ...prev,
                                    vision: {
                                      ...prev.vision,
                                      metrics: prev.vision.metrics.filter((_, i) => i !== idx),
                                    },
                                  }),
                                  'Metric deleted'
                                )
                              }
                              className="absolute top-2 right-2 text-red-500 hover:text-red-700 cursor-pointer"
                              title="Delete metric"
                            >
                              <FaTrash size={9} />
                            </button>
                            <input
                              type="text"
                              value={m.value}
                              onChange={(e) =>
                                updateData((prev) => {
                                  const metrics = [...prev.vision.metrics];
                                  metrics[idx] = { ...metrics[idx], value: e.target.value };
                                  return { ...prev, vision: { ...prev.vision, metrics } };
                                })
                              }
                              placeholder="Value"
                              className="w-full px-2.5 py-1.5 rounded border border-black/15 text-xs font-semibold bg-white pr-6"
                            />
                            <input
                              type="text"
                              value={m.label}
                              onChange={(e) =>
                                updateData((prev) => {
                                  const metrics = [...prev.vision.metrics];
                                  metrics[idx] = { ...metrics[idx], label: e.target.value };
                                  return { ...prev, vision: { ...prev.vision, metrics } };
                                })
                              }
                              placeholder="Label"
                              className="w-full px-2.5 py-1.5 rounded border border-black/15 text-xs bg-white"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Scrolling Photos */}
              <section className="bg-white rounded-3xl border border-black/10 p-6 sm:p-8 shadow-xs space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/8 pb-4">
                  <div className="flex items-center gap-3">
                    <FaImages className="text-[#B8860B]" size={18} />
                    <div>
                      <span className="text-[10px] tracking-[0.3em] text-[#B8860B] uppercase font-semibold block">
                        SECTION 03
                      </span>
                      <h2 className="font-serif text-xl sm:text-2xl uppercase tracking-[0.06em]">
                        Scrolling Showcase Photos ({siteData.slideshowPhotos.length})
                      </h2>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      updateData(
                        (prev) => ({
                          ...prev,
                          slideshowPhotos: [
                            ...prev.slideshowPhotos,
                            {
                              id: `slide-${Date.now()}`,
                              src: '/images/slideshow/01.jpg?v=3',
                              alt: `Gokulraj Pictures Showcase ${prev.slideshowPhotos.length + 1}`,
                            },
                          ],
                        }),
                        'Scrolling photo added'
                      )
                    }
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#111111] hover:bg-[#B8860B] text-white text-[10px] tracking-[0.2em] uppercase font-semibold cursor-pointer transition-colors"
                  >
                    <FaPlus size={10} />
                    <span>Add Photo</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {siteData.slideshowPhotos.map((slide, idx) => (
                    <div
                      key={slide.id}
                      className="p-4 rounded-2xl border border-black/10 bg-[#FAFAFA] space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-[#B8860B]">
                          Photo #{idx + 1}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() =>
                              updateData((prev) => {
                                const arr = [...prev.slideshowPhotos];
                                [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]];
                                return { ...prev, slideshowPhotos: arr };
                              })
                            }
                            className="p-1.5 rounded-lg border border-black/10 bg-white disabled:opacity-30 cursor-pointer"
                            title="Move Up"
                          >
                            <FaArrowUp size={10} />
                          </button>
                          <button
                            type="button"
                            disabled={idx === siteData.slideshowPhotos.length - 1}
                            onClick={() =>
                              updateData((prev) => {
                                const arr = [...prev.slideshowPhotos];
                                [arr[idx + 1], arr[idx]] = [arr[idx], arr[idx + 1]];
                                return { ...prev, slideshowPhotos: arr };
                              })
                            }
                            className="p-1.5 rounded-lg border border-black/10 bg-white disabled:opacity-30 cursor-pointer"
                            title="Move Down"
                          >
                            <FaArrowDown size={10} />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              updateData(
                                (prev) => ({
                                  ...prev,
                                  slideshowPhotos: prev.slideshowPhotos.filter((s) => s.id !== slide.id),
                                }),
                                'Scrolling photo deleted'
                              )
                            }
                            className="p-1.5 rounded-lg border border-red-200 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white cursor-pointer"
                            title="Delete Photo"
                          >
                            <FaTrash size={10} />
                          </button>
                        </div>
                      </div>

                      <ImageField
                        value={slide.src}
                        onChange={(val) =>
                          updateData((prev) => ({
                            ...prev,
                            slideshowPhotos: prev.slideshowPhotos.map((s) =>
                              s.id === slide.id ? { ...s, src: val } : s
                            ),
                          }))
                        }
                        onError={(msg) => showToast(msg, true)}
                      />
                    </div>
                  ))}
                </div>
              </section>

              {/* Home Studio Space Preview Cards */}
              <section className="bg-white rounded-3xl border border-black/10 p-6 sm:p-8 shadow-xs space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/8 pb-4">
                  <div>
                    <span className="text-[10px] tracking-[0.3em] text-[#B8860B] uppercase font-semibold">
                      SECTION 04
                    </span>
                    <h2 className="font-serif text-xl sm:text-2xl uppercase tracking-[0.06em]">
                      Home Page Studio Preview Cards ({siteData.homeStudioCards.length})
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const num = String(siteData.homeStudioCards.length + 1).padStart(2, '0');
                      updateData(
                        (prev) => ({
                          ...prev,
                          homeStudioCards: [
                            ...prev.homeStudioCards,
                            {
                              id: `home-studio-${Date.now()}`,
                              number: num,
                              title: 'NEW STUDIO SHOOT',
                              tagline: 'Editorial & Custom Studio Sessions',
                              image: '/images/studio/model-1.jpg',
                              tags: ['Studio', 'Editorial'],
                            },
                          ],
                        }),
                        'Home studio card added'
                      );
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#111111] hover:bg-[#B8860B] text-white text-[10px] tracking-[0.2em] uppercase font-semibold cursor-pointer"
                  >
                    <FaPlus size={10} />
                    <span>Add Card</span>
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {siteData.homeStudioCards.map((card, idx) => (
                    <div key={card.id} className="p-4 rounded-2xl border border-black/10 bg-[#FAFAFA] space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <input
                          type="text"
                          value={card.title}
                          onChange={(e) =>
                            updateData((prev) => {
                              const arr = [...prev.homeStudioCards];
                              arr[idx] = { ...arr[idx], title: e.target.value };
                              return { ...prev, homeStudioCards: arr };
                            })
                          }
                          className="flex-1 px-3 py-1.5 rounded-lg border border-black/15 text-xs font-semibold bg-white"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            updateData(
                              (prev) => ({
                                ...prev,
                                homeStudioCards: prev.homeStudioCards.filter((c) => c.id !== card.id),
                              }),
                              'Studio card deleted'
                            )
                          }
                          className="p-2 rounded-lg border border-red-200 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white cursor-pointer"
                        >
                          <FaTrash size={10} />
                        </button>
                      </div>
                      <input
                        type="text"
                        value={card.tagline}
                        onChange={(e) =>
                          updateData((prev) => {
                            const arr = [...prev.homeStudioCards];
                            arr[idx] = { ...arr[idx], tagline: e.target.value };
                            return { ...prev, homeStudioCards: arr };
                          })
                        }
                        placeholder="Tagline"
                        className="w-full px-3 py-1.5 rounded-lg border border-black/15 text-xs bg-white"
                      />
                      <ImageField
                        value={card.image}
                        onChange={(val) =>
                          updateData((prev) => {
                            const arr = [...prev.homeStudioCards];
                            arr[idx] = { ...arr[idx], image: val };
                            return { ...prev, homeStudioCards: arr };
                          })
                        }
                        onDelete={() =>
                          updateData((prev) => {
                            const arr = [...prev.homeStudioCards];
                            arr[idx] = { ...arr[idx], image: '' };
                            return { ...prev, homeStudioCards: arr };
                          })
                        }
                        onError={(msg) => showToast(msg, true)}
                      />
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB 2: OUR WORK MANAGEMENT */}
          {/* ========================================================= */}
          {activeTab === 'our-work' && (
            <div className="space-y-8">
              {/* Our Work Categories */}
              <section className="bg-white rounded-3xl border border-black/10 p-6 sm:p-8 shadow-xs space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/8 pb-4">
                  <div>
                    <span className="text-[10px] tracking-[0.3em] text-[#B8860B] uppercase font-semibold">
                      OUR WORK CATEGORIES
                    </span>
                    <h2 className="font-serif text-xl sm:text-2xl uppercase tracking-[0.06em]">
                      Filter Categories ({siteData.workCategories.length})
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      updateData(
                        (prev) => ({
                          ...prev,
                          workCategories: [
                            ...prev.workCategories,
                            { id: `cat-${Date.now()}`, label: 'New Category' },
                          ],
                        }),
                        'Category added'
                      )
                    }
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#111111] hover:bg-[#B8860B] text-white text-[10px] tracking-[0.2em] uppercase font-semibold cursor-pointer"
                  >
                    <FaPlus size={10} />
                    <span>Add Category</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {siteData.workCategories.map((cat, idx) => (
                    <div key={cat.id} className="flex items-center gap-2 p-3 rounded-xl bg-[#FAFAFA] border border-black/10">
                      <input
                        type="text"
                        value={cat.label}
                        onChange={(e) =>
                          updateData((prev) => {
                            const arr = [...prev.workCategories];
                            arr[idx] = { ...arr[idx], label: e.target.value };
                            return { ...prev, workCategories: arr };
                          })
                        }
                        className="flex-1 px-3 py-1.5 rounded-lg border border-black/15 text-xs bg-white"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          updateData(
                            (prev) => ({
                              ...prev,
                              workCategories: prev.workCategories.filter((c) => c.id !== cat.id),
                            }),
                            'Category deleted'
                          )
                        }
                        className="p-2 rounded-lg border border-red-200 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white cursor-pointer"
                      >
                        <FaTrash size={10} />
                      </button>
                    </div>
                  ))}
                </div>
              </section>

              {/* Couples Management */}
              <section className="bg-white rounded-3xl border border-black/10 p-6 sm:p-8 shadow-xs space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/8 pb-4">
                  <div>
                    <span className="text-[10px] tracking-[0.3em] text-[#B8860B] uppercase font-semibold">
                      COUPLE STORIES &amp; ALBUMS
                    </span>
                    <h2 className="font-serif text-xl sm:text-2xl uppercase tracking-[0.06em]">
                      Couples ({siteData.couples.length})
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const id = `couple-${Date.now()}`;
                      const newCouple: CoupleItem = {
                        id,
                        slug: id,
                        names: 'New Couple',
                        tagline: 'A Timeless Wedding Story',
                        venue: 'Heritage Venue',
                        location: 'Coimbatore, Tamil Nadu',
                        date: 'December 2026',
                        coverImage: '/images/couples/dharan-sree-1.jpg',
                        story: 'Share the story of this celebration...',
                        photoCount: 1,
                        ceremonies: [
                          { id: 'all', label: 'All Photos' },
                          { id: 'muhurtham', label: 'Muhurtham' },
                        ],
                        photos: [
                          {
                            url: '/images/couples/dharan-sree-1.jpg',
                            caption: 'Ceremony Highlight',
                            ceremony: 'muhurtham',
                            aspect: 'wide',
                          },
                        ],
                      };
                      updateData(
                        (prev) => ({ ...prev, couples: [...prev.couples, newCouple] }),
                        'New couple added'
                      );
                      setSelectedCoupleId(id);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#111111] hover:bg-[#B8860B] text-white text-[10px] tracking-[0.2em] uppercase font-semibold cursor-pointer"
                  >
                    <FaPlus size={10} />
                    <span>Add Couple</span>
                  </button>
                </div>

                {/* Couple Selector Pills */}
                <div className="flex flex-wrap gap-2">
                  {siteData.couples.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setSelectedCoupleId(c.id)}
                      className={`px-4 py-2 rounded-full text-xs font-semibold tracking-[0.12em] uppercase cursor-pointer transition-colors ${
                        activeCouple?.id === c.id
                          ? 'bg-[#B8860B] text-white'
                          : 'bg-[#FAFAFA] text-[#555555] border border-black/10 hover:border-[#B8860B]'
                      }`}
                    >
                      {c.names}
                    </button>
                  ))}
                </div>

                {activeCouple && (
                  <div className="space-y-6 pt-4 border-t border-black/10">
                    <div className="flex items-center justify-between">
                      <h3 className="font-serif text-lg uppercase tracking-[0.08em]">
                        Editing: {activeCouple.names}
                      </h3>
                      <button
                        type="button"
                        onClick={() =>
                          updateData(
                            (prev) => ({
                              ...prev,
                              couples: prev.couples.filter((c) => c.id !== activeCouple.id),
                            }),
                            'Couple deleted'
                          )
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-red-200 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white text-[10px] tracking-[0.15em] uppercase font-semibold cursor-pointer"
                      >
                        <FaTrash size={10} />
                        <span>Delete Couple</span>
                      </button>
                    </div>

                    {/* Couple Metadata */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[10px] tracking-[0.2em] uppercase font-semibold text-[#555555] mb-1">
                          Couple Names
                        </label>
                        <input
                          type="text"
                          value={activeCouple.names}
                          onChange={(e) =>
                            updateCouple(activeCouple.id, (c) => ({ ...c, names: e.target.value }))
                          }
                          className="w-full px-3 py-2 rounded-xl border border-black/15 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] tracking-[0.2em] uppercase font-semibold text-[#555555] mb-1">
                          Location
                        </label>
                        <input
                          type="text"
                          value={activeCouple.location}
                          onChange={(e) =>
                            updateCouple(activeCouple.id, (c) => ({ ...c, location: e.target.value }))
                          }
                          className="w-full px-3 py-2 rounded-xl border border-black/15 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] tracking-[0.2em] uppercase font-semibold text-[#555555] mb-1">
                          Date
                        </label>
                        <input
                          type="text"
                          value={activeCouple.date}
                          onChange={(e) =>
                            updateCouple(activeCouple.id, (c) => ({ ...c, date: e.target.value }))
                          }
                          className="w-full px-3 py-2 rounded-xl border border-black/15 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] tracking-[0.2em] uppercase font-semibold text-[#555555] mb-1">
                          Venue
                        </label>
                        <input
                          type="text"
                          value={activeCouple.venue}
                          onChange={(e) =>
                            updateCouple(activeCouple.id, (c) => ({ ...c, venue: e.target.value }))
                          }
                          className="w-full px-3 py-2 rounded-xl border border-black/15 text-sm"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-[10px] tracking-[0.2em] uppercase font-semibold text-[#555555] mb-1">
                          Tagline
                        </label>
                        <input
                          type="text"
                          value={activeCouple.tagline}
                          onChange={(e) =>
                            updateCouple(activeCouple.id, (c) => ({ ...c, tagline: e.target.value }))
                          }
                          className="w-full px-3 py-2 rounded-xl border border-black/15 text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] tracking-[0.2em] uppercase font-semibold text-[#555555] mb-1">
                        Story Paragraph
                      </label>
                      <textarea
                        rows={3}
                        value={activeCouple.story}
                        onChange={(e) =>
                          updateCouple(activeCouple.id, (c) => ({ ...c, story: e.target.value }))
                        }
                        className="w-full px-3 py-2 rounded-xl border border-black/15 text-sm"
                      />
                    </div>

                    <ImageField
                      label="Couple Cover Photo"
                      value={activeCouple.coverImage}
                      onChange={(val) =>
                        updateCouple(activeCouple.id, (c) => ({ ...c, coverImage: val }))
                      }
                      onDelete={() =>
                        updateCouple(activeCouple.id, (c) => ({ ...c, coverImage: '' }))
                      }
                      onError={(msg) => showToast(msg, true)}
                    />

                    {/* Couple Ceremony Categories */}
                    <div className="p-4 rounded-2xl bg-[#FAFAFA] border border-black/10 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-[#555555]">
                          Couple Ceremony Categories
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateCouple(activeCouple.id, (c) => ({
                              ...c,
                              ceremonies: [
                                ...c.ceremonies,
                                { id: `ceremony-${Date.now()}`, label: 'New Ceremony' },
                              ],
                            }))
                          }
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#111111] text-white text-[10px] uppercase tracking-[0.15em] font-semibold cursor-pointer"
                        >
                          <FaPlus size={9} />
                          <span>Add Ceremony</span>
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {activeCouple.ceremonies.map((cer, cIdx) => (
                          <div key={cer.id} className="flex items-center gap-1.5 bg-white px-2.5 py-1.5 rounded-lg border border-black/10">
                            <input
                              type="text"
                              value={cer.label}
                              onChange={(e) =>
                                updateCouple(activeCouple.id, (c) => {
                                  const arr = [...c.ceremonies];
                                  arr[cIdx] = { ...arr[cIdx], label: e.target.value };
                                  return { ...c, ceremonies: arr };
                                })
                              }
                              className="text-xs w-28 focus:outline-none"
                            />
                            {cer.id !== 'all' && (
                              <button
                                type="button"
                                onClick={() =>
                                  updateCouple(activeCouple.id, (c) => ({
                                    ...c,
                                    ceremonies: c.ceremonies.filter((x) => x.id !== cer.id),
                                  }))
                                }
                                className="text-red-500 hover:text-red-700 cursor-pointer"
                              >
                                <FaTrash size={10} />
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Couple Photos */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-[#555555]">
                          Couple Album Photos ({activeCouple.photos.length})
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateCouple(activeCouple.id, (c) => {
                              const photos = [
                                ...c.photos,
                                {
                                  url: c.coverImage || '/images/couples/dharan-sree-1.jpg',
                                  caption: 'New Ceremony Moment',
                                  ceremony: c.ceremonies[1]?.id || 'muhurtham',
                                  aspect: 'wide' as const,
                                },
                              ];
                              return { ...c, photos, photoCount: photos.length };
                            })
                          }
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#111111] hover:bg-[#B8860B] text-white text-[10px] uppercase tracking-[0.15em] font-semibold cursor-pointer"
                        >
                          <FaPlus size={9} />
                          <span>Add Photo</span>
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {activeCouple.photos.map((photo, pIdx) => (
                          <div key={pIdx} className="p-4 rounded-2xl bg-[#FAFAFA] border border-black/10 space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-[#B8860B]">
                                Photo {pIdx + 1}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateCouple(activeCouple.id, (c) => {
                                    const photos = c.photos.filter((_, i) => i !== pIdx);
                                    return { ...c, photos, photoCount: photos.length };
                                  })
                                }
                                className="p-1.5 rounded-lg border border-red-200 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white cursor-pointer"
                              >
                                <FaTrash size={10} />
                              </button>
                            </div>

                            <ImageField
                              value={photo.url}
                              onChange={(val) =>
                                updateCouple(activeCouple.id, (c) => {
                                  const photos = [...c.photos];
                                  photos[pIdx] = { ...photos[pIdx], url: val };
                                  return { ...c, photos };
                                })
                              }
                              onError={(msg) => showToast(msg, true)}
                            />

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              <input
                                type="text"
                                value={photo.caption}
                                onChange={(e) =>
                                  updateCouple(activeCouple.id, (c) => {
                                    const photos = [...c.photos];
                                    photos[pIdx] = { ...photos[pIdx], caption: e.target.value };
                                    return { ...c, photos };
                                  })
                                }
                                placeholder="Caption"
                                className="px-3 py-1.5 rounded-lg border border-black/15 text-xs bg-white"
                              />
                              <select
                                value={photo.ceremony}
                                onChange={(e) =>
                                  updateCouple(activeCouple.id, (c) => {
                                    const photos = [...c.photos];
                                    photos[pIdx] = { ...photos[pIdx], ceremony: e.target.value };
                                    return { ...c, photos };
                                  })
                                }
                                className="px-3 py-1.5 rounded-lg border border-black/15 text-xs bg-white"
                              >
                                {activeCouple.ceremonies
                                  .filter((cer) => cer.id !== 'all')
                                  .map((cer) => (
                                    <option key={cer.id} value={cer.id}>
                                      {cer.label}
                                    </option>
                                  ))}
                              </select>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </section>

              {/* Films Management */}
              <section className="bg-white rounded-3xl border border-black/10 p-6 sm:p-8 shadow-xs space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/8 pb-4">
                  <div className="flex items-center gap-2.5">
                    <FaFilm className="text-[#B8860B]" size={18} />
                    <h2 className="font-serif text-xl sm:text-2xl uppercase tracking-[0.06em]">
                      Cinematic Films ({siteData.films.length})
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      updateData(
                        (prev) => ({
                          ...prev,
                          films: [
                            ...prev.films,
                            {
                              id: `film-${Date.now()}`,
                              title: 'New Wedding Film',
                              subtitle: 'A Cinematic Wedding Story',
                              category: 'Wedding Film',
                              duration: '10:00 MINS',
                              date: 'December 2026',
                              location: 'Coimbatore, Tamil Nadu',
                              thumbnail: '/images/different-banner/video-1.jpg',
                              videoUrl: '/videos/demo-film.mp4',
                              youtubeUrl: 'https://youtu.be/',
                              tag: 'Wedding Film',
                              description: 'Film description...',
                            },
                          ],
                        }),
                        'Film added'
                      )
                    }
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#111111] hover:bg-[#B8860B] text-white text-[10px] tracking-[0.2em] uppercase font-semibold cursor-pointer"
                  >
                    <FaPlus size={10} />
                    <span>Add Film</span>
                  </button>
                </div>

                <div className="space-y-4">
                  {siteData.films.map((film, idx) => (
                    <div key={film.id} className="p-5 rounded-2xl border border-black/10 bg-[#FAFAFA] space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] tracking-[0.25em] uppercase font-bold text-[#B8860B]">
                          Film 0{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateData(
                              (prev) => ({
                                ...prev,
                                films: prev.films.filter((f) => f.id !== film.id),
                              }),
                              'Film deleted'
                            )
                          }
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-red-200 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white text-[10px] uppercase font-semibold cursor-pointer"
                        >
                          <FaTrash size={10} />
                          <span>Delete</span>
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <input
                          type="text"
                          value={film.title}
                          onChange={(e) =>
                            updateData((prev) => {
                              const films = [...prev.films];
                              films[idx] = { ...films[idx], title: e.target.value };
                              return { ...prev, films };
                            })
                          }
                          placeholder="Film Title"
                          className="px-3 py-2 rounded-xl border border-black/15 text-xs bg-white"
                        />
                        <input
                          type="text"
                          value={film.youtubeUrl}
                          onChange={(e) =>
                            updateData((prev) => {
                              const films = [...prev.films];
                              films[idx] = { ...films[idx], youtubeUrl: e.target.value };
                              return { ...prev, films };
                            })
                          }
                          placeholder="Paste YouTube Link"
                          className="px-3 py-2 rounded-xl border border-black/15 text-xs bg-white"
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <input
                          type="text"
                          value={film.location}
                          onChange={(e) =>
                            updateData((prev) => {
                              const films = [...prev.films];
                              films[idx] = { ...films[idx], location: e.target.value };
                              return { ...prev, films };
                            })
                          }
                          placeholder="Location"
                          className="px-3 py-2 rounded-xl border border-black/15 text-xs bg-white"
                        />
                        <input
                          type="text"
                          value={film.duration}
                          onChange={(e) =>
                            updateData((prev) => {
                              const films = [...prev.films];
                              films[idx] = { ...films[idx], duration: e.target.value };
                              return { ...prev, films };
                            })
                          }
                          placeholder="Duration"
                          className="px-3 py-2 rounded-xl border border-black/15 text-xs bg-white"
                        />
                        <input
                          type="text"
                          value={film.tag}
                          onChange={(e) =>
                            updateData((prev) => {
                              const films = [...prev.films];
                              films[idx] = { ...films[idx], tag: e.target.value };
                              return { ...prev, films };
                            })
                          }
                          placeholder="Tag"
                          className="px-3 py-2 rounded-xl border border-black/15 text-xs bg-white"
                        />
                      </div>

                      <VideoField
                        label="Film Video File / URL"
                        value={film.videoUrl}
                        onChange={(val) =>
                          updateData((prev) => {
                            const films = [...prev.films];
                            films[idx] = { ...films[idx], videoUrl: val };
                            return { ...prev, films };
                          })
                        }
                        onError={(msg) => showToast(msg, true)}
                      />

                      <ImageField
                        label="Film Thumbnail Cover"
                        value={film.thumbnail}
                        onChange={(val) =>
                          updateData((prev) => {
                            const films = [...prev.films];
                            films[idx] = { ...films[idx], thumbnail: val };
                            return { ...prev, films };
                          })
                        }
                        onError={(msg) => showToast(msg, true)}
                      />
                    </div>
                  ))}
                </div>
              </section>

              {/* Reels Management */}
              <section className="bg-white rounded-3xl border border-black/10 p-6 sm:p-8 shadow-xs space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/8 pb-4">
                  <div className="flex items-center gap-2.5">
                    <FaInstagram className="text-[#B8860B]" size={18} />
                    <h2 className="font-serif text-xl sm:text-2xl uppercase tracking-[0.06em]">
                      Wedding Reels ({siteData.reels.length})
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      updateData(
                        (prev) => ({
                          ...prev,
                          reels: [
                            ...prev.reels,
                            {
                              id: `reel-${Date.now()}`,
                              title: 'New Instagram Reel',
                              couple: 'Gokulraj Pictures',
                              thumbnail: '/images/reels/reel-1.jpg',
                              instagramUrl: 'https://www.instagram.com/gokulrajpictures/',
                            },
                          ],
                        }),
                        'Reel added'
                      )
                    }
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#111111] hover:bg-[#B8860B] text-white text-[10px] tracking-[0.2em] uppercase font-semibold cursor-pointer"
                  >
                    <FaPlus size={10} />
                    <span>Add Reel</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {siteData.reels.map((reel, idx) => (
                    <div key={reel.id} className="p-4 rounded-2xl border border-black/10 bg-[#FAFAFA] space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-[#B8860B]">
                          Reel #{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateData(
                              (prev) => ({
                                ...prev,
                                reels: prev.reels.filter((r) => r.id !== reel.id),
                              }),
                              'Reel deleted'
                            )
                          }
                          className="p-1.5 rounded-lg border border-red-200 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white cursor-pointer"
                        >
                          <FaTrash size={10} />
                        </button>
                      </div>

                      <input
                        type="text"
                        value={reel.instagramUrl}
                        onChange={(e) =>
                          updateData((prev) => {
                            const reels = [...prev.reels];
                            reels[idx] = { ...reels[idx], instagramUrl: e.target.value };
                            return { ...prev, reels };
                          })
                        }
                        placeholder="Paste Instagram Reel URL"
                        className="w-full px-3 py-2 rounded-xl border border-black/15 text-xs bg-white"
                      />

                      <input
                        type="text"
                        value={reel.title}
                        onChange={(e) =>
                          updateData((prev) => {
                            const reels = [...prev.reels];
                            reels[idx] = { ...reels[idx], title: e.target.value };
                            return { ...prev, reels };
                          })
                        }
                        placeholder="Reel Title (alt)"
                        className="w-full px-3 py-2 rounded-xl border border-black/15 text-xs bg-white"
                      />

                      <ImageField
                        label="Reel Cover Image"
                        value={reel.thumbnail}
                        onChange={(val) =>
                          updateData((prev) => {
                            const reels = [...prev.reels];
                            reels[idx] = { ...reels[idx], thumbnail: val };
                            return { ...prev, reels };
                          })
                        }
                        onError={(msg) => showToast(msg, true)}
                      />
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB 3: STUDIO SPACE MANAGEMENT */}
          {/* ========================================================= */}
          {activeTab === 'studio-space' && (
            <div className="space-y-8">
              <div className="flex flex-wrap items-center justify-between gap-4 bg-white rounded-3xl border border-black/10 p-6 shadow-xs">
                <div>
                  <span className="text-[10px] tracking-[0.3em] text-[#B8860B] uppercase font-semibold">
                    STUDIO SPACE CATEGORIES
                  </span>
                  <h2 className="font-serif text-xl sm:text-2xl uppercase tracking-[0.06em]">
                    Model, Baby, Commercial &amp; Custom Shoots ({siteData.studioCategories.length})
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const num = String(siteData.studioCategories.length + 1).padStart(2, '0');
                    updateData(
                      (prev) => ({
                        ...prev,
                        studioCategories: [
                          ...prev.studioCategories,
                          {
                            id: `studio-cat-${Date.now()}`,
                            number: num,
                            title: 'NEW SHOOT CATEGORY',
                            categoryName: 'New Shoot',
                            tagline: 'Custom Studio Sessions & Editorial Work',
                            description: 'Describe this studio shoot category...',
                            pictures: [{ url: '/images/studio/model-1.jpg' }],
                          },
                        ],
                      }),
                      'Studio category added'
                    );
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#111111] hover:bg-[#B8860B] text-white text-[10px] tracking-[0.2em] uppercase font-semibold cursor-pointer"
                >
                  <FaPlus size={10} />
                  <span>Add Studio Category</span>
                </button>
              </div>

              {siteData.studioCategories.map((cat) => (
                <section
                  key={cat.id}
                  className="bg-white rounded-3xl border border-black/10 p-6 sm:p-8 shadow-xs space-y-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/8 pb-4">
                    <h3 className="font-serif text-xl uppercase tracking-[0.06em]">
                      {cat.number} • {cat.title}
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        updateData(
                          (prev) => ({
                            ...prev,
                            studioCategories: prev.studioCategories.filter((c) => c.id !== cat.id),
                          }),
                          'Studio category deleted'
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-red-200 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white text-[10px] tracking-[0.15em] uppercase font-semibold cursor-pointer"
                    >
                      <FaTrash size={10} />
                      <span>Delete Category</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[10px] tracking-[0.2em] uppercase font-semibold text-[#555555] mb-1">
                        Category Title
                      </label>
                      <input
                        type="text"
                        value={cat.title}
                        onChange={(e) =>
                          updateStudioCat(cat.id, (c) => ({ ...c, title: e.target.value }))
                        }
                        className="w-full px-3 py-2 rounded-xl border border-black/15 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] tracking-[0.2em] uppercase font-semibold text-[#555555] mb-1">
                        Short Name
                      </label>
                      <input
                        type="text"
                        value={cat.categoryName}
                        onChange={(e) =>
                          updateStudioCat(cat.id, (c) => ({ ...c, categoryName: e.target.value }))
                        }
                        className="w-full px-3 py-2 rounded-xl border border-black/15 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] tracking-[0.2em] uppercase font-semibold text-[#555555] mb-1">
                        Tagline
                      </label>
                      <input
                        type="text"
                        value={cat.tagline}
                        onChange={(e) =>
                          updateStudioCat(cat.id, (c) => ({ ...c, tagline: e.target.value }))
                        }
                        className="w-full px-3 py-2 rounded-xl border border-black/15 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-[0.2em] uppercase font-semibold text-[#555555] mb-1">
                      Description
                    </label>
                    <textarea
                      rows={2}
                      value={cat.description}
                      onChange={(e) =>
                        updateStudioCat(cat.id, (c) => ({ ...c, description: e.target.value }))
                      }
                      className="w-full px-3 py-2 rounded-xl border border-black/15 text-sm"
                    />
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-[#555555]">
                        Photos ({cat.pictures.length})
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateStudioCat(cat.id, (c) => ({
                            ...c,
                            pictures: [...c.pictures, { url: '/images/studio/model-1.jpg' }],
                          }))
                        }
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#111111] hover:bg-[#B8860B] text-white text-[10px] uppercase tracking-[0.15em] font-semibold cursor-pointer"
                      >
                        <FaPlus size={9} />
                        <span>Add Photo</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {cat.pictures.map((pic, pIdx) => (
                        <div key={pIdx} className="p-4 rounded-2xl bg-[#FAFAFA] border border-black/10">
                          <ImageField
                            label={`Photo ${pIdx + 1}`}
                            value={pic.url}
                            onChange={(val) =>
                              updateStudioCat(cat.id, (c) => {
                                const pictures = [...c.pictures];
                                pictures[pIdx] = { url: val };
                                return { ...c, pictures };
                              })
                            }
                            onDelete={() =>
                              updateStudioCat(cat.id, (c) => ({
                                ...c,
                                pictures: c.pictures.filter((_, i) => i !== pIdx),
                              }))
                            }
                            onError={(msg) => showToast(msg, true)}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              ))}
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB 4: CONTACT INQUIRIES */}
          {/* ========================================================= */}
          {activeTab === 'inquiries' && (
            <section className="bg-white rounded-3xl border border-black/10 p-6 sm:p-8 shadow-xs space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/8 pb-4">
                <div>
                  <span className="text-[10px] tracking-[0.3em] text-[#B8860B] uppercase font-semibold">
                    CONTACT SUBMISSIONS
                  </span>
                  <h2 className="font-serif text-xl sm:text-2xl uppercase tracking-[0.06em]">
                    Client Inquiries ({inquiries.length})
                  </h2>
                </div>
                {inquiries.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      saveInquiries([]);
                      setInquiries([]);
                      showToast('All inquiries cleared');
                    }}
                    className="px-4 py-2 rounded-full border border-red-200 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white text-[10px] tracking-[0.18em] uppercase font-semibold cursor-pointer"
                  >
                    Clear All
                  </button>
                )}
              </div>

              {inquiries.length === 0 ? (
                <div className="py-16 text-center text-sm text-[#666666] font-serif italic">
                  No inquiries yet. When a visitor fills out the Contact form and clicks SEND, it will appear here.
                </div>
              ) : (
                <div className="space-y-4">
                  {inquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className={`p-5 rounded-2xl border transition-colors ${
                        inq.status === 'new'
                          ? 'border-[#FFBA00]/60 bg-[#FFBA00]/[0.04]'
                          : 'border-black/10 bg-[#FAFAFA]'
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                        <div>
                          <div className="flex items-center gap-2.5">
                            <h3 className="font-serif text-lg font-medium text-[#111111]">
                              {inq.name}
                            </h3>
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[9px] tracking-[0.2em] uppercase font-bold ${
                                inq.status === 'new'
                                  ? 'bg-[#FFBA00] text-black'
                                  : 'bg-black/10 text-[#555555]'
                              }`}
                            >
                              {inq.status}
                            </span>
                          </div>
                          <p className="text-xs text-[#B8860B] font-semibold uppercase tracking-[0.15em] mt-1">
                            {inq.service}
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-[11px] text-[#666666]">
                            {new Date(inq.createdAt).toLocaleString()}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              const updated = inquiries.map((item) =>
                                item.id === inq.id
                                  ? {
                                      ...item,
                                      status: (item.status === 'new' ? 'read' : 'new') as
                                        | 'new'
                                        | 'read',
                                    }
                                  : item
                              );
                              saveInquiries(updated);
                              setInquiries(updated);
                            }}
                            className="px-3 py-1.5 rounded-full border border-black/15 bg-white hover:bg-[#111111] hover:text-white text-[10px] tracking-[0.15em] uppercase font-semibold cursor-pointer"
                          >
                            {inq.status === 'new' ? 'Mark Read' : 'Mark New'}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              const updated = inquiries.filter((item) => item.id !== inq.id);
                              saveInquiries(updated);
                              setInquiries(updated);
                              showToast('Inquiry deleted');
                            }}
                            className="p-2 rounded-full border border-red-200 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white cursor-pointer"
                            title="Delete Inquiry"
                          >
                            <FaTrash size={10} />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#444444] mb-3">
                        <div>
                          <span className="font-semibold text-[#111111]">Phone:</span> {inq.phone}
                        </div>
                        <div>
                          <span className="font-semibold text-[#111111]">Email:</span> {inq.email}
                        </div>
                      </div>

                      {inq.message && (
                        <p className="text-sm text-[#222222] bg-white p-3.5 rounded-xl border border-black/5">
                          {inq.message}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
