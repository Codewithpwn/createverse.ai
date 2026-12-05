import { ReactNode, useState } from 'react';
import { StudioRoute, UserSession } from '../types/studio';

interface StudioShellProps {
  activeRoute: StudioRoute;
  onNavigate: (route: StudioRoute) => void;
  session: UserSession;
  onSignOut: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  headerTitle: string;
  headerBadge: string;
  children: ReactNode;
}

interface NavItem {
  route: StudioRoute;
  label: string;
  icon: string;
  badge?: string;
}

const WORKSPACE_ITEMS: NavItem[] = [
  { route: 'home', label: 'Home', icon: 'home' },
  { route: 'create-video', label: 'Create New Video', icon: 'add_circle' },
];

const STUDIO_ITEMS: NavItem[] = [
  { route: 'script-writer', label: 'AI Script Writer', icon: 'edit_note' },
  { route: 'storyboard', label: 'Storyboard Studio', icon: 'view_carousel' },
  { route: 'voice-studio', label: 'AI Voice Studio', icon: 'graphic_eq' },
  { route: 'character-studio', label: 'Character Studio', icon: 'face_retouching_natural' },
  { route: 'image-gen', label: 'AI Image Generator', icon: 'image' },
  { route: 'video-gen', label: 'AI Video Generator', icon: 'video_stable', badge: 'KLING' },
  { route: 'sound-studio', label: 'Sound Studio', icon: 'music_note' },
  { route: 'video-editor', label: 'Video Editor', icon: 'movie_edit' },
];

const LIBRARY_ITEMS: NavItem[] = [
  { route: 'projects', label: 'My Projects', icon: 'folder_open' },
  { route: 'media-library', label: 'Media Library', icon: 'perm_media' },
  { route: 'templates', label: 'Templates', icon: 'dashboard_customize' },
  { route: 'brand-kit', label: 'Brand Kit', icon: 'palette' },
];

const MOBILE_DRAWER_ITEMS: { route: StudioRoute; label: string }[] = [
  { route: 'home', label: 'Home' },
  { route: 'create-video', label: 'Create New Video' },
  { route: 'script-writer', label: 'AI Script Writer' },
  { route: 'storyboard', label: 'Storyboard Studio' },
  { route: 'voice-studio', label: 'AI Voice Studio' },
  { route: 'character-studio', label: 'Character Studio' },
  { route: 'image-gen', label: 'AI Image Generator' },
  { route: 'video-gen', label: 'AI Video (Kling)' },
  { route: 'sound-studio', label: 'Sound Studio' },
  { route: 'video-editor', label: 'Video Editor' },
  { route: 'projects', label: 'My Projects' },
  { route: 'media-library', label: 'Media Library' },
  { route: 'templates', label: 'Templates' },
  { route: 'brand-kit', label: 'Brand Kit' },
  { route: 'billing', label: 'Credits & Plan' },
  { route: 'settings', label: 'Settings' },
];

export function StudioShell({
  activeRoute,
  onNavigate,
  session,
  onSignOut,
  isDark,
  onToggleTheme,
  headerTitle,
  headerBadge,
  children,
}: StudioShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);

  const handleNav = (route: StudioRoute) => {
    setMobileMenuOpen(false);
    setAccountMenuOpen(false);
    onNavigate(route);
  };

  const renderDesktopNavButton = (item: NavItem, compact = false) => {
    const isActive = activeRoute === item.route;
    const badgeText =
      item.route === 'video-gen' && activeRoute === 'video-gen' ? 'ALL' : item.badge;

    return (
      <button
        key={item.route}
        type="button"
        onClick={() => handleNav(item.route)}
        aria-current={isActive ? 'page' : undefined}
        className={`w-full flex items-center justify-between gap-gutter-xs px-gutter-sm ${
          compact ? 'py-1.5' : 'py-2'
        } rounded font-label text-label-md transition-colors duration-state-change cursor-pointer text-left ${
          isActive
            ? 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container'
            : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high hover:text-light-on-surface dark:hover:text-dark-on-surface'
        }`}
      >
        <span className="flex items-center gap-gutter-sm min-w-0">
          <span
            className="material-symbols-outlined text-[18px] shrink-0"
            style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
            aria-hidden="true"
          >
            {item.icon}
          </span>
          <span className="truncate whitespace-nowrap">{item.label}</span>
        </span>
        {badgeText && (
          <span
            className={`font-mono text-mono-sm shrink-0 ${
              isActive
                ? 'text-light-on-primary-container dark:text-dark-on-primary-container'
                : 'text-light-secondary dark:text-dark-secondary'
            }`}
          >
            {badgeText}
          </span>
        )}
      </button>
    );
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-light-surface dark:bg-dark-surface">
      {/* Persistent Desktop Studio Sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 min-h-screen bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-r border-light-outline-variant dark:border-dark-outline-variant flex-col justify-between p-gutter-md">
        <div className="flex flex-col gap-gutter-lg">
          {/* Brand Mark */}
          <div className="flex items-center justify-between gap-gutter-sm px-gutter-xs">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className="flex items-center gap-gutter-sm cursor-pointer text-left"
            >
              <div className="w-8 h-8 rounded bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  auto_awesome_motion
                </span>
              </div>
              <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface whitespace-nowrap">
                CreateVerse AI
              </span>
            </button>
            <span className="font-mono text-mono-sm px-2 py-0.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-primary dark:text-dark-primary whitespace-nowrap shrink-0">
              {session.isOwner ? 'OWNER' : session.planName.toUpperCase()}
            </span>
          </div>

          {/* Navigation Groups */}
          <nav aria-label="Studio navigation" className="flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="px-gutter-sm font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant uppercase tracking-wider">
                Workspace
              </span>
              {WORKSPACE_ITEMS.map((item) => renderDesktopNavButton(item, false))}
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <span className="px-gutter-sm font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant uppercase tracking-wider">
                Studios
              </span>
              {STUDIO_ITEMS.map((item) => renderDesktopNavButton(item, true))}
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <span className="px-gutter-sm font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant uppercase tracking-wider">
                Library
              </span>
              {LIBRARY_ITEMS.map((item) => renderDesktopNavButton(item, true))}
            </div>
          </nav>
        </div>

        {/* Account Footer */}
        <div className="flex flex-col gap-gutter-xs pt-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant">
          {renderDesktopNavButton(
            { route: 'billing', label: 'Subscription & Credits', icon: 'payments' },
            true,
          )}
          {renderDesktopNavButton({ route: 'settings', label: 'Settings', icon: 'settings' }, true)}
        </div>
      </aside>

      {/* Mobile Top Header */}
      <header className="lg:hidden sticky top-0 z-20 bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-b border-light-outline-variant dark:border-dark-outline-variant px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open studio navigation"
            className="inline-flex items-center justify-center w-9 h-9 rounded bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              menu
            </span>
          </button>
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="flex items-center gap-gutter-xs cursor-pointer"
          >
            <div className="w-7 h-7 rounded bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center">
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                auto_awesome_motion
              </span>
            </div>
            <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface whitespace-nowrap">
              CreateVerse
            </span>
          </button>
        </div>

        <div className="flex items-center gap-gutter-xs">
          <button
            type="button"
            onClick={() => handleNav('sign-in')}
            className="font-mono text-mono-sm px-2 py-1 rounded-full bg-light-surface-container dark:bg-dark-surface-container text-light-primary dark:text-dark-primary tabular-nums cursor-pointer"
          >
            {session.isOwner ? 'OWNER' : session.planName.toUpperCase()}
          </button>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            className="inline-flex items-center justify-center w-9 h-9 rounded bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              {isDark ? 'light_mode' : 'dark_mode'}
            </span>
          </button>
        </div>
      </header>

      {/* Slide-out Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-30 bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest p-gutter-md flex flex-col justify-between overflow-y-auto">
          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between pb-gutter-sm border-b border-light-outline-variant dark:border-dark-outline-variant">
              <span className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                CreateVerse Studios
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation"
                className="w-9 h-9 rounded bg-light-surface-container dark:bg-dark-surface-container flex items-center justify-center text-light-on-surface dark:text-dark-on-surface cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <nav aria-label="Mobile studio navigation" className="grid grid-cols-2 gap-gutter-xs">
              {MOBILE_DRAWER_ITEMS.map((item) => {
                const isActive = activeRoute === item.route;
                return (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => handleNav(item.route)}
                    className={`px-gutter-sm py-2.5 rounded font-label text-label-md text-left cursor-pointer ${
                      isActive
                        ? 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container'
                        : 'bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <div className="pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-gutter-sm">
              <div className="min-w-0">
                <p className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface truncate">
                  {session.email}
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {session.isOwner ? 'Owner Free Access' : `${session.planName} Plan`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onSignOut();
                }}
                className="px-gutter-sm py-2 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface font-label text-label-sm cursor-pointer shrink-0"
              >
                Switch Account
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Studio Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Desktop Top Studio Header */}
        <header className="hidden lg:flex sticky top-0 z-20 bg-light-surface dark:bg-dark-surface border-b border-light-outline-variant dark:border-dark-outline-variant px-gutter-lg py-gutter-md items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-md min-w-0">
            <h1 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface whitespace-nowrap">
              {headerTitle}
            </h1>
            <span className="font-mono text-mono-sm px-2.5 py-1 rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums truncate">
              {headerBadge}
            </span>
          </div>

          <div className="flex items-center gap-gutter-sm shrink-0 relative">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle light or dark mode"
              className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors duration-state-change cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                {isDark ? 'light_mode' : 'dark_mode'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleNav('video-gen')}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change cursor-pointer whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                movie_edit
              </span>
              <span>Create Video</span>
            </button>

            <button
              type="button"
              onClick={() => setAccountMenuOpen((prev) => !prev)}
              aria-label={`Account menu for ${session.name}`}
              className="w-10 h-10 rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container flex items-center justify-center font-label text-label-md cursor-pointer hover:opacity-90 transition-opacity"
            >
              {session.initials}
            </button>

            {accountMenuOpen && (
              <div className="absolute right-0 top-12 w-72 rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md shadow-lg flex flex-col gap-gutter-sm z-30">
                <div className="flex flex-col gap-0.5 pb-gutter-sm border-b border-light-outline-variant dark:border-dark-outline-variant">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface truncate">
                      {session.name}
                    </span>
                    <span className="font-mono text-mono-sm text-success shrink-0">
                      {session.isOwner ? 'OWNER' : session.planName.toUpperCase()}
                    </span>
                  </div>
                  <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                    {session.email}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => handleNav('billing')}
                  className="w-full text-left px-gutter-sm py-1.5 rounded hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high font-label text-label-md text-light-on-surface dark:text-dark-on-surface flex items-center gap-gutter-sm cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    payments
                  </span>
                  <span>Subscription &amp; Plans</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setAccountMenuOpen(false);
                    onSignOut();
                  }}
                  className="w-full text-left px-gutter-sm py-1.5 rounded hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high font-label text-label-md text-light-primary dark:text-dark-primary flex items-center gap-gutter-sm cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    logout
                  </span>
                  <span>Sign In / Owner Gate</span>
                </button>
              </div>
            )}
          </div>
        </header>

        {children}
      </div>
    </div>
  );
}
