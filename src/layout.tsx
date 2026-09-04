import { useState, type ReactElement, type ReactNode } from "react";
import { useApp } from "./context";
import { useTheme, type ThemeMode } from "./theme";
import type { Page } from "./types";
import { Avatar } from "./ui";
import { GopportunitiesLogo } from "./logo";
export { GopportunitiesLogo } from "./logo";

// ─── Theme Toggle ──────────────────────────────────────────────────────────────

const SunIcon = () => (
  <svg
    className="w-3.5 h-3.5"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <circle cx="12" cy="12" r="5" />
    <line x1="12" y1="1" x2="12" y2="3" />
    <line x1="12" y1="21" x2="12" y2="23" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
    <line x1="1" y1="12" x2="3" y2="12" />
    <line x1="21" y1="12" x2="23" y2="12" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </svg>
);

const MoonIcon = () => (
  <svg
    className="w-3.5 h-3.5"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
  </svg>
);

const SystemIcon = () => (
  <svg
    className="w-3.5 h-3.5"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2a10 10 0 010 20V2z" fill="currentColor" stroke="none" />
  </svg>
);

const THEME_OPTIONS: {
  mode: ThemeMode;
  label: string;
  Icon: () => ReactElement;
}[] = [
  { mode: "light", label: "Light", Icon: SunIcon },
  { mode: "system", label: "System", Icon: SystemIcon },
  { mode: "dark", label: "Dark", Icon: MoonIcon },
];

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  return (
    <div
      className={`flex items-center gap-0.5 p-0.5 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg ${className}`}
    >
      {THEME_OPTIONS.map(({ mode, label, Icon }) => (
        <button
          key={mode}
          onClick={() => setTheme(mode)}
          title={label}
          className={`flex items-center justify-center w-7 h-7 rounded-md transition-all duration-150 ${
            theme === mode
              ? "bg-white dark:bg-gray-700 text-indigo-600 dark:text-indigo-400 shadow-sm"
              : "text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300"
          }`}
        >
          <Icon />
        </button>
      ))}
    </div>
  );
}

// ─── Nav icons ─────────────────────────────────────────────────────────────────

const icons = {
  dashboard: (
    <svg
      style={{ width: "18px", height: "18px" }}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
    >
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </svg>
  ),
  applications: (
    <svg
      style={{ width: "18px", height: "18px" }}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
    >
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </svg>
  ),
  profile: (
    <svg
      style={{ width: "18px", height: "18px" }}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
    >
      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  ),
  users: (
    <svg
      style={{ width: "18px", height: "18px" }}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
    >
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 00-3-3.87" />
      <path d="M16 3.13a4 4 0 010 7.75" />
    </svg>
  ),
  building: (
    <svg
      style={{ width: "18px", height: "18px" }}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
    >
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  ),
  settings: (
    <svg
      style={{ width: "18px", height: "18px" }}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
    </svg>
  ),
  logout: (
    <svg
      style={{ width: "18px", height: "18px" }}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
    >
      <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  ),
  bell: (
    <svg
      style={{ width: "20px", height: "20px" }}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
    >
      <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 01-3.46 0" />
    </svg>
  ),
  menu: (
    <svg
      style={{ width: "20px", height: "20px" }}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
    >
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  ),
  close: (
    <svg
      style={{ width: "20px", height: "20px" }}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  ),
};

// ─── NavItem ───────────────────────────────────────────────────────────────────

function NavItem({
  icon,
  label,
  active,
  onClick,
  danger,
}: {
  icon: ReactNode;
  label: string;
  active?: boolean;
  onClick: () => void;
  danger?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
        active
          ? "bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300"
          : danger
            ? "text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
            : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700/60"
      }`}
    >
      <span
        className={`flex-shrink-0 ${active ? "text-indigo-600 dark:text-indigo-400" : ""}`}
      >
        {icon}
      </span>
      <span>{label}</span>
      {active && (
        <span className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400" />
      )}
    </button>
  );
}

// ─── Sidebar ───────────────────────────────────────────────────────────────────

export function Sidebar({ onMobileClose }: { onMobileClose?: () => void }) {
  const { page, navigate, user, setUser } = useApp();

  const handleNavigate = (p: Page) => {
    navigate(p);
    onMobileClose?.();
  };

  const handleLogout = () => {
    setUser(null);
    navigate("login");
    onMobileClose?.();
  };

  const isCandidate = user?.type === "candidate";

  const navItems = isCandidate
    ? [
        {
          page: "candidate-dashboard" as Page,
          label: "Dashboard",
          icon: icons.dashboard,
        },
        {
          page: "candidate-applications" as Page,
          label: "My Applications",
          icon: icons.applications,
        },
        {
          page: "candidate-profile" as Page,
          label: "My Profile",
          icon: icons.profile,
        },
        {
          page: "candidate-settings" as Page,
          label: "Settings",
          icon: icons.settings,
        },
      ]
    : [
        {
          page: "company-dashboard" as Page,
          label: "Dashboard",
          icon: icons.dashboard,
        },
        {
          page: "company-applicants" as Page,
          label: "Applicants",
          icon: icons.users,
        },
        {
          page: "company-profile" as Page,
          label: "Company Profile",
          icon: icons.building,
        },
        {
          page: "company-settings" as Page,
          label: "Settings",
          icon: icons.settings,
        },
      ];

  return (
    <div className="flex flex-col h-full bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800">
      <div className="px-4 py-5 border-b border-gray-100 dark:border-gray-800">
        <GopportunitiesLogo />
      </div>

      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {navItems.map((item) => (
          <NavItem
            key={item.page}
            icon={item.icon}
            label={item.label}
            active={page === item.page}
            onClick={() => handleNavigate(item.page)}
          />
        ))}
      </nav>

      <div className="px-3 py-4 border-t border-gray-100 dark:border-gray-800 space-y-1">
        <NavItem
          icon={icons.logout}
          label="Logout"
          onClick={handleLogout}
          danger
        />
        <div className="flex items-center gap-3 px-3 py-2 mt-1">
          <Avatar src={user?.avatar} name={user?.name ?? "User"} size="sm" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
              {user?.name}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
              {user?.email}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── TopBar ────────────────────────────────────────────────────────────────────

export function TopBar({
  title,
  onMenuClick,
  actions,
}: {
  title?: string;
  onMenuClick?: () => void;
  actions?: ReactNode;
}) {
  const { user } = useApp();
  return (
    <div className="h-14 flex items-center gap-4 px-4 sm:px-6 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 flex-shrink-0">
      <button
        onClick={onMenuClick}
        className="lg:hidden text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
      >
        {icons.menu}
      </button>
      {title && (
        <h1 className="text-base font-semibold text-gray-900 dark:text-gray-100 hidden sm:block">
          {title}
        </h1>
      )}
      <div className="flex-1" />
      <div className="flex items-center gap-2">
        {actions}
        <ThemeToggle />
        <button className="relative text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
          {icons.bell}
          <span className="absolute top-1 right-1 w-2 h-2 bg-indigo-600 dark:bg-indigo-400 rounded-full" />
        </button>
        <Avatar
          src={user?.avatar}
          name={user?.name ?? "User"}
          size="sm"
          className="ring-2 ring-white dark:ring-gray-800 ring-offset-1 ring-offset-transparent"
        />
      </div>
    </div>
  );
}

// ─── AppShell ──────────────────────────────────────────────────────────────────

export function AppShell({
  children,
  title,
  actions,
}: {
  children: ReactNode;
  title?: string;
  actions?: ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex h-full bg-gray-50 dark:bg-slate-900">
      {/* Desktop sidebar */}
      <div className="hidden lg:flex flex-col w-60 flex-shrink-0">
        <Sidebar />
      </div>

      {/* Mobile sidebar drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="absolute inset-0 bg-black/40 dark:bg-black/60"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative w-72 flex flex-col bg-white dark:bg-gray-900">
            <div className="flex items-center justify-between px-4 py-5 border-b border-gray-100 dark:border-gray-800">
              <GopportunitiesLogo />
              <button
                onClick={() => setMobileOpen(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                {icons.close}
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <Sidebar onMobileClose={() => setMobileOpen(false)} />
            </div>
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 min-h-0">
        <TopBar
          title={title}
          onMenuClick={() => setMobileOpen(true)}
          actions={actions}
        />
        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
