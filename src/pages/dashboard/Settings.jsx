import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Activity,
  Bell,
  Check,
  ChevronDown,
  CircleHelp,
  CreditCard,
  Download,
  KeyRound,
  Laptop,
  LockKeyhole,
  Mail,
  Monitor,
  Plus,
  Save,
  ShieldCheck,
  Smartphone,
  Sparkles,
  UserRound,
  UsersRound,
  Wifi,
  X,
} from 'lucide-react';

const initialProfile = {
  fullName: 'Aria Vance',
  displayName: 'Aria',
  specialty: 'Studio Director & Lead Colorist',
  email: 'aria.vance@bellestudio.co',
  phone: '+1 (415) 302-8819',
  timezone: 'Pacific Time (US & Canada) · GMT-7',
  language: 'English (US) · Belle Curated',
};

const tabs = [
  { label: 'Personal Profile', icon: UserRound },
  { label: 'Login & Security', icon: LockKeyhole },
  { label: 'Staff & Role Permissions', icon: UsersRound },
  { label: 'Notifications & Alerts', icon: Bell },
  { label: 'Billing & Subscriptions', icon: CreditCard },
  { label: 'Integrations', icon: Sparkles },
];

const initialSessions = [
  {
    name: 'MacBook Pro 16” (Sonoma)',
    detail: 'San Francisco, CA · Chrome 124.0.2 · IP 172.56.21.90',
    time: 'Active now',
    current: true,
    icon: Laptop,
  },
  {
    name: 'iPad Pro 12.9” — Floor POS Terminal 01',
    detail: 'San Francisco, CA · Belle Studio App v3.4',
    time: '18m ago',
    current: false,
    icon: Monitor,
  },
  {
    name: 'iPhone 15 Pro (iOS 17.5)',
    detail: 'San Francisco, CA · Belle Companion',
    time: '2h ago',
    current: false,
    icon: Smartphone,
  },
];

function SectionHeading({ title, description, badge }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div>
        <h2 className="text-sm font-semibold text-[#2D2824]">{title}</h2>
        {description && (
          <p className="mt-1 max-w-xl text-xs leading-relaxed text-[#796F68]">
            {description}
          </p>
        )}
      </div>
      {badge && (
        <span className="shrink-0 rounded-md bg-[#F7ECE8] px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#9A6E5B]">
          {badge}
        </span>
      )}
    </div>
  );
}

function ProfileField({ label, name, value, onChange, className = '', children }) {
  return (
    <label className={`block min-w-0 ${className}`}>
      <span className="mb-1.5 block text-[9px] font-semibold uppercase tracking-[0.08em] text-[#81766D]">
        {label}
      </span>
      {children || (
        <input
          name={name}
          value={value}
          onChange={onChange}
          className="h-9 w-full rounded-md border border-[#E5E1DD] bg-[#F8F7F6] px-3 text-xs text-[#403A35] outline-none transition focus:border-[#9A6D43] focus:bg-white focus:ring-2 focus:ring-[#9A6D43]/10"
        />
      )}
    </label>
  );
}

function SettingsCard({ children, className = '', id }) {
  return (
    <section
      id={id}
      className={`rounded-xl border border-[#E6E2DE] bg-white p-4 sm:p-5 ${className}`}
    >
      {children}
    </section>
  );
}

function SettingsPage() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(initialProfile);
  const [savedProfile, setSavedProfile] = useState(initialProfile);
  const [sessions, setSessions] = useState(initialSessions);
  const [activeTab, setActiveTab] = useState('Personal Profile');
  const [notice, setNotice] = useState('');
  const [passwordDialogOpen, setPasswordDialogOpen] = useState(false);

  const updateProfile = (event) => {
    const { name, value } = event.target;
    setProfile((current) => ({ ...current, [name]: value }));
  };

  const saveProfile = (event) => {
    event.preventDefault();
    setSavedProfile(profile);
    setNotice('Your profile changes have been saved.');
  };

  const discardChanges = () => {
    setProfile(savedProfile);
    setNotice('Unsaved changes were discarded.');
  };

  const signOutOtherSessions = () => {
    setSessions((current) => current.filter((session) => session.current));
    setNotice('All other studio sessions have been signed out.');
  };

  const exportReport = () => {
    const report = new Blob(
      [JSON.stringify({ profile: savedProfile, exportedAt: new Date().toISOString() }, null, 2)],
      { type: 'application/json' },
    );
    const url = URL.createObjectURL(report);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'studio-settings-report.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-full bg-[#F7F6F5] px-4 py-5 text-[#2D2824] sm:px-6 sm:py-6 lg:px-7">
      <div className="mx-auto max-w-[1440px]">
        <header className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mb-1 text-[9px] font-medium uppercase tracking-[0.13em] text-[#8F705C]">
              The numbers, beautifully clear
            </p>
            <h1 className="text-xl font-semibold tracking-tight text-[#292522] sm:text-2xl">
              Studio Profile &amp; Settings
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={exportReport}
              className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#E4DFDA] bg-white px-3 text-[11px] font-medium text-[#514840] transition hover:bg-[#F9F7F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#94663F]"
            >
              <Download size={13} aria-hidden="true" />
              Export report
            </button>
            <button
              type="button"
              onClick={() => navigate('/dashboard/Appointment')}
              className="inline-flex h-9 items-center gap-1.5 rounded-md bg-[#8B5E36] px-3 text-[11px] font-semibold text-white transition hover:bg-[#744B2A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#94663F] focus-visible:ring-offset-2"
            >
              <Plus size={13} aria-hidden="true" />
              New appointment
            </button>
          </div>
        </header>

        <SettingsCard className="mb-3 !p-3.5 sm:!p-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#E9E4DF] bg-[#FBFAF9] text-[#8C7564]">
                <UserRound size={21} strokeWidth={1.5} aria-hidden="true" />
                <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-[#9A6D43] text-[8px] font-bold text-white">
                  A
                </span>
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-sm font-semibold">Aria Vance</h2>
                  <span className="rounded-full bg-[#8D6847] px-2 py-0.5 text-[9px] font-medium text-white">
                    Super Administrator
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] text-[#736A63]">
                  Studio Director &amp; Lead Colorist · Overseeing Flagship West Sanctuary
                </p>
                <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-[#81776F]">
                  <span className="inline-flex items-center gap-1">
                    <Mail size={11} aria-hidden="true" />
                    aria.vance@bellestudio.co
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Activity size={11} aria-hidden="true" />
                    +1 (415) 302-8819
                  </span>
                  <span>Member since March 2021</span>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setNotice('You are currently managing Belle Studio.')}
              className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-[#E5E1DD] px-3 text-[10px] font-medium text-[#514840] transition hover:bg-[#F8F6F4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#94663F]"
            >
              <Wifi size={12} aria-hidden="true" />
              Switch studio
            </button>
          </div>
        </SettingsCard>

        <nav
          aria-label="Settings sections"
          className="-mx-1 mb-3 flex gap-1 overflow-x-auto px-1 pb-1"
        >
          {tabs.map(({ label, icon: Icon }) => (
            <button
              key={label}
              type="button"
              onClick={() => {
                setActiveTab(label);
                if (label === 'Login & Security') {
                  document.getElementById('login-security')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                } else if (label === 'Integrations') {
                  document.getElementById('hardware-integrations')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                } else if (label === 'Personal Profile') {
                  document.getElementById('personal-profile')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                } else {
                  setNotice(`${label} settings will be available soon.`);
                }
              }}
              aria-current={activeTab === label ? 'page' : undefined}
              className={`inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md px-2.5 text-[10px] font-medium transition sm:px-3 ${
                activeTab === label
                  ? 'bg-[#8B5E36] text-white'
                  : 'text-[#756B63] hover:bg-white hover:text-[#3D352E]'
              }`}
            >
              <Icon size={12} aria-hidden="true" />
              {label}
            </button>
          ))}
        </nav>

        <div className="grid grid-cols-1 items-start gap-3 xl:grid-cols-[minmax(0,1.8fr)_minmax(260px,0.9fr)]">
          <div className="space-y-3">
            <SettingsCard id="personal-profile">
              <SectionHeading
                title="Administrator Profile"
                description="Primary information displayed on booking manifests, POS tickets, and client confirmations."
              />
              <form className="mt-3.5" onSubmit={saveProfile}>
                <div className="grid grid-cols-1 gap-x-3 gap-y-3 sm:grid-cols-2">
                  <ProfileField label="Full legal name" name="fullName" value={profile.fullName} onChange={updateProfile} />
                  <ProfileField label="Preferred display name" name="displayName" value={profile.displayName} onChange={updateProfile} />
                  <ProfileField
                    className="sm:col-span-2"
                    label="Professional designation & specialty"
                    name="specialty"
                    value={profile.specialty}
                    onChange={updateProfile}
                  />
                  <ProfileField label="Direct administrator email" name="email" value={profile.email} onChange={updateProfile} />
                  <ProfileField label="Business contact phone" name="phone" value={profile.phone} onChange={updateProfile} />
                  <ProfileField label="System timezone" name="timezone" value={profile.timezone} onChange={updateProfile}>
                    <span className="relative block">
                      <select
                        name="timezone"
                        value={profile.timezone}
                        onChange={updateProfile}
                        className="h-9 w-full appearance-none rounded-md border border-[#E5E1DD] bg-[#F8F7F6] px-3 pr-8 text-xs text-[#403A35] outline-none focus:border-[#9A6D43] focus:bg-white focus:ring-2 focus:ring-[#9A6D43]/10"
                      >
                        <option>Pacific Time (US &amp; Canada) · GMT-7</option>
                        <option>Mountain Time (US &amp; Canada) · GMT-6</option>
                        <option>Central Time (US &amp; Canada) · GMT-5</option>
                        <option>Eastern Time (US &amp; Canada) · GMT-4</option>
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#766C64]" size={13} aria-hidden="true" />
                    </span>
                  </ProfileField>
                  <ProfileField label="Locale & language" name="language" value={profile.language} onChange={updateProfile}>
                    <span className="relative block">
                      <select
                        name="language"
                        value={profile.language}
                        onChange={updateProfile}
                        className="h-9 w-full appearance-none rounded-md border border-[#E5E1DD] bg-[#F8F7F6] px-3 pr-8 text-xs text-[#403A35] outline-none focus:border-[#9A6D43] focus:bg-white focus:ring-2 focus:ring-[#9A6D43]/10"
                      >
                        <option>English (US) · Belle Curated</option>
                        <option>English (UK)</option>
                        <option>French</option>
                        <option>Spanish</option>
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#766C64]" size={13} aria-hidden="true" />
                    </span>
                  </ProfileField>
                </div>
                <div className="mt-3.5 flex flex-wrap items-center justify-end gap-2">
                  {notice && (
                    <p className="mr-auto text-[11px] text-[#6F8067]" role="status">
                      {notice}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={discardChanges}
                    className="h-8 rounded-md px-3 text-[10px] font-medium text-[#776D65] transition hover:bg-[#F7F5F3]"
                  >
                    Discard
                  </button>
                  <button
                    type="submit"
                    className="inline-flex h-8 items-center gap-1.5 rounded-md bg-[#8B5E36] px-3.5 text-[10px] font-semibold text-white transition hover:bg-[#744B2A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#94663F] focus-visible:ring-offset-2"
                  >
                    <Save size={12} aria-hidden="true" />
                    Save changes
                  </button>
                </div>
              </form>
            </SettingsCard>

            <SettingsCard id="login-security">
              <div className="flex items-start justify-between gap-3">
                <SectionHeading
                  title="Login & Security Credentials"
                  description="Manage authentication protocols and active register sessions."
                />
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#F7ECE8] text-sm font-medium text-[#9A6E5B]">
                  {sessions.length}
                </span>
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#E9E5E1] bg-[#F9F8F7] p-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-md border border-[#E7E1DB] bg-white text-[#8B6848]">
                    <KeyRound size={15} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold">Master Password</p>
                    <p className="text-[9px] text-[#81766D]">Last updated 42 days ago · Strength: Optimal</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setPasswordDialogOpen(true)}
                  className="h-8 rounded-md border border-[#E3DEDA] bg-white px-3 text-[10px] font-medium text-[#514840] transition hover:bg-[#F8F6F4]"
                >
                  Update password
                </button>
              </div>

              <div className="mt-3 flex items-center justify-between gap-2">
                <p className="text-[9px] font-semibold uppercase tracking-[0.08em] text-[#81766D]">
                  Active studio sessions ({sessions.length})
                </p>
                {sessions.length > 1 && (
                  <button
                    type="button"
                    onClick={signOutOtherSessions}
                    className="text-[9px] font-medium text-[#8D6847] hover:text-[#684528]"
                  >
                    Revoke other sessions
                  </button>
                )}
              </div>
              <div className="mt-2 space-y-1.5">
                {sessions.map(({ name, detail, time, current, icon: Icon }) => (
                  <div
                    key={name}
                    className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-lg border border-[#E9E5E1] bg-[#F9F8F7] px-2.5 py-2"
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <Icon size={14} className="shrink-0 text-[#70675F]" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="truncate text-[10px] font-semibold text-[#3D3732]">
                          {name}
                          {current && (
                            <span className="ml-1.5 rounded-full bg-[#F3E9DF] px-1.5 py-0.5 text-[8px] font-medium text-[#8D6847]">
                              Current Session
                            </span>
                          )}
                        </p>
                        <p className="truncate text-[9px] text-[#81766D]">{detail}</p>
                      </div>
                    </div>
                    <span className={`ml-auto shrink-0 text-[9px] ${current ? 'text-[#8D6847]' : 'text-[#746B64]'}`}>
                      {time}
                    </span>
                  </div>
                ))}
              </div>
              {sessions.length > 1 && (
                <button
                  type="button"
                  onClick={signOutOtherSessions}
                  className="mt-2.5 inline-flex h-7 items-center gap-1.5 rounded-md bg-[#FCE9E7] px-2.5 text-[9px] font-semibold text-[#A24E47] transition hover:bg-[#F8DAD7]"
                >
                  <X size={11} aria-hidden="true" />
                  Sign out all other sessions
                </button>
              )}
            </SettingsCard>
          </div>

          <aside className="space-y-3">
            <SettingsCard>
              <SectionHeading title="Studio Summary" badge="Active" />
              <div className="mt-3 grid grid-cols-2 gap-2">
                <div className="rounded-lg border border-[#E9E5E1] bg-[#F9F8F7] p-2.5">
                  <p className="text-[9px] text-[#756B63]">Assigned Stylists</p>
                  <p className="mt-0.5 text-lg font-semibold leading-none text-[#332D28]">12</p>
                  <p className="mt-1 text-[9px] text-[#81766D]">Riverside branch</p>
                </div>
                <div className="rounded-lg border border-[#E9E5E1] bg-[#F9F8F7] p-2.5">
                  <p className="text-[9px] text-[#756B63]">Security Level</p>
                  <p className="mt-0.5 text-lg font-semibold leading-none text-[#332D28]">Tier 1</p>
                  <p className="mt-1 text-[9px] text-[#81766D]">Full admin rights</p>
                </div>
              </div>
            </SettingsCard>

            <SettingsCard id="hardware-integrations">
              <div className="flex items-start justify-between gap-2">
                <SectionHeading title="Hardware & Integrations" />
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#F7ECE8] text-[#916F58]">
                  <Wifi size={14} aria-hidden="true" />
                </span>
              </div>
              <div className="mt-3 space-y-1.5">
                <IntegrationRow title="Twilio SMS Gateway" detail="98.6% 30-Day Delivery" status="Connected" />
                <IntegrationRow title="Google Calendar Two-Way" detail="aria.vance@gmail.com" status="Synced" />
                <IntegrationRow title="Stripe Reader Terminal" detail="Floor 01 · S/N 491-098" status="Online" />
              </div>
              <button
                type="button"
                onClick={() => setNotice('Additional hardware setup is not available yet.')}
                className="mt-2.5 flex h-8 w-full items-center justify-center gap-1.5 rounded-md border border-[#E5E1DD] text-[10px] font-medium text-[#514840] transition hover:bg-[#F8F6F4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#94663F]"
              >
                <Plus size={12} aria-hidden="true" />
                Connect additional hardware
              </button>
            </SettingsCard>

            <div className="flex items-start gap-2 rounded-xl border border-[#E9E2D9] bg-[#FBF9F6] p-3.5 text-[#776D65]">
              <ShieldCheck size={15} className="mt-0.5 shrink-0 text-[#8D6847]" aria-hidden="true" />
              <p className="text-[10px] leading-relaxed">
                Your studio profile is visible only to authorized team members.{' '}
                <button
                  type="button"
                  onClick={() => setNotice('Contact your studio administrator for account support.')}
                  className="inline-flex items-center gap-0.5 font-semibold text-[#8D6847] hover:underline"
                >
                  <CircleHelp size={10} aria-hidden="true" />
                  Learn more
                </button>
              </p>
            </div>
          </aside>
        </div>
      </div>

      {passwordDialogOpen && (
        <PasswordDialog
          onClose={() => setPasswordDialogOpen(false)}
          onSaved={() => {
            setPasswordDialogOpen(false);
            setNotice('Your password has been updated.');
          }}
        />
      )}
    </div>
  );
}

function IntegrationRow({ title, detail, status }) {
  return (
    <div className="flex items-start justify-between gap-2 rounded-lg border border-[#E9E5E1] bg-[#F9F8F7] px-2.5 py-2">
      <div className="min-w-0">
        <p className="truncate text-[10px] font-medium text-[#3D3732]">{title}</p>
        <p className="truncate text-[9px] text-[#81766D]">{detail}</p>
      </div>
      <span className="shrink-0 pt-0.5 text-[9px] font-medium text-[#8D6847]">{status}</span>
    </div>
  );
}

function PasswordDialog({ onClose, onSaved }) {
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [error, setError] = useState('');

  const submitPassword = (event) => {
    event.preventDefault();
    if (password.length < 8) {
      setError('Use at least 8 characters for your new password.');
      return;
    }
    if (password !== confirmation) {
      setError('The passwords do not match.');
      return;
    }
    onSaved();
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#211b17]/40 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="password-dialog-title"
        className="w-full max-w-sm rounded-xl border border-[#E6E2DE] bg-white p-5 shadow-xl"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 id="password-dialog-title" className="text-sm font-semibold text-[#2D2824]">
              Update password
            </h2>
            <p className="mt-1 text-xs text-[#796F68]">Choose a new password with at least 8 characters.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded-md p-1 text-[#796F68] hover:bg-[#F7F5F3]"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
        <form className="mt-4 space-y-3" onSubmit={submitPassword}>
          <label className="block text-xs font-medium text-[#514840]">
            New password
            <input
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-1.5 h-9 w-full rounded-md border border-[#E5E1DD] bg-[#F8F7F6] px-3 text-sm outline-none focus:border-[#9A6D43] focus:bg-white focus:ring-2 focus:ring-[#9A6D43]/10"
              required
            />
          </label>
          <label className="block text-xs font-medium text-[#514840]">
            Confirm new password
            <input
              type="password"
              autoComplete="new-password"
              value={confirmation}
              onChange={(event) => setConfirmation(event.target.value)}
              className="mt-1.5 h-9 w-full rounded-md border border-[#E5E1DD] bg-[#F8F7F6] px-3 text-sm outline-none focus:border-[#9A6D43] focus:bg-white focus:ring-2 focus:ring-[#9A6D43]/10"
              required
            />
          </label>
          {error && <p className="text-xs text-[#A24E47]" role="alert">{error}</p>}
          <button
            type="submit"
            className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-md bg-[#8B5E36] text-xs font-semibold text-white transition hover:bg-[#744B2A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#94663F] focus-visible:ring-offset-2"
          >
            <Check size={13} aria-hidden="true" />
            Save new password
          </button>
        </form>
      </section>
    </div>
  );
}

export default SettingsPage;
