import { useEffect, useState } from 'react';
import { DashboardView } from './components/DashboardView';
import { PromptToVideoView } from './components/PromptToVideoView';
import { SecondaryStudiosView } from './components/SecondaryStudiosView';
import { SignInGateView } from './components/SignInGateView';
import { StudioShell } from './components/StudioShell';
import { SubscriptionPlansView } from './components/SubscriptionPlansView';
import { YogaStudioView } from './components/YogaStudioView';
import {
  INITIAL_CHARACTERS,
  INITIAL_PROJECTS,
  INITIAL_VOICES,
  INITIAL_YOGA_SCENES,
} from './data/studioData';
import {
  CharacterProfile,
  OWNER_EMAIL,
  PlanTier,
  ProjectItem,
  StudioRoute,
  StudioScene,
  UserSession,
} from './types/studio';

const DEFAULT_SESSION: UserSession = {
  email: OWNER_EMAIL,
  name: 'Pawan Bhokare',
  initials: 'OW',
  isOwner: true,
  planName: 'Owner Free',
  creditsRemaining: 'Unlimited',
};

export default function App() {
  const [route, setRoute] = useState<StudioRoute>('home');
  const [session, setSession] = useState<UserSession>(DEFAULT_SESSION);
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('createverse-theme') !== 'light';
    } catch {
      return true;
    }
  });

  const [projects, setProjects] = useState<ProjectItem[]>(INITIAL_PROJECTS);
  const [scenes, setScenes] = useState<StudioScene[]>(INITIAL_YOGA_SCENES);
  const [characters, setCharacters] = useState<CharacterProfile[]>(INITIAL_CHARACTERS);
  const [voices] = useState(INITIAL_VOICES);
  const [presetEngine, setPresetEngine] = useState<string>('Sora Storyboard');
  const [exportToast, setExportToast] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('createverse-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  function handleNavigate(
    target: StudioRoute,
    options?: { presetEngine?: string; projectId?: string },
  ) {
    if (options?.presetEngine) {
      setPresetEngine(options.presetEngine);
    }
    setRoute(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleUpdateProject(id: string, patch: Partial<ProjectItem>) {
    setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  }

  function handleExportPackage(title: string, payload: unknown) {
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-studio-export.json`;
    a.click();
    URL.revokeObjectURL(url);
    setExportToast(`Exported "${title}" production bundle.`);
    window.setTimeout(() => setExportToast(null), 4000);
  }

  function handleSelectPlan(tier: PlanTier) {
    if (session.isOwner) return;
    setSession((prev) => ({
      ...prev,
      planName: tier.name,
      creditsRemaining: tier.credits,
    }));
  }

  if (route === 'sign-in') {
    return (
      <SignInGateView
        initialEmail={session.email}
        onSignIn={(nextSession) => {
          setSession(nextSession);
          setRoute('home');
        }}
        onBackToStudio={() => setRoute('home')}
      />
    );
  }

  const headerMeta = (() => {
    switch (route) {
      case 'home':
        return {
          title: 'Studio Home',
          badge: session.isOwner
            ? 'Balanced Tier · Unlimited (Owner)'
            : `${session.planName} · ${session.creditsRemaining} cr left`,
        };
      case 'create-video':
        return {
          title: '50s Yoga Flow — Video Preview',
          badge: `5 Scenes · 50s · ${session.isOwner ? 'Owner Free' : session.planName}`,
        };
      case 'video-gen':
        return {
          title: 'Prompt-to-Video Studio',
          badge: 'GLM-5 + Sora + Higgsfield + Kling + ElevenLabs',
        };
      case 'billing':
        return {
          title: 'Subscription & Plans',
          badge: session.isOwner
            ? 'Owner Access · All Features Free'
            : `${session.planName} Plan · Razorpay INR`,
        };
      default:
        return {
          title: 'CreateVerse Studio',
          badge: session.isOwner ? 'Owner Free · All Studios' : `${session.planName} Tier`,
        };
    }
  })();

  return (
    <StudioShell
      activeRoute={route}
      onNavigate={(r) => handleNavigate(r)}
      session={session}
      onSignOut={() => setRoute('sign-in')}
      isDark={isDark}
      onToggleTheme={() => setIsDark((prev) => !prev)}
      headerTitle={headerMeta.title}
      headerBadge={headerMeta.badge}
    >
      {exportToast && (
        <div
          role="status"
          className="fixed bottom-4 right-4 z-40 rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-success px-gutter-md py-gutter-sm shadow-lg flex items-center gap-gutter-sm"
        >
          <span className="material-symbols-outlined text-[18px] text-success" aria-hidden="true">
            download_done
          </span>
          <span className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface">
            {exportToast}
          </span>
        </div>
      )}

      {route === 'home' && (
        <DashboardView
          session={session}
          projects={projects}
          characters={characters}
          voices={voices}
          onNavigate={handleNavigate}
          onUpdateProject={handleUpdateProject}
          onExportProject={(proj) => handleExportPackage(proj.title, proj)}
        />
      )}

      {route === 'create-video' && (
        <YogaStudioView
          scenes={scenes}
          session={session}
          onExportStoryboard={() => handleExportPackage('50s-yoga-flow', scenes)}
        />
      )}

      {route === 'video-gen' && (
        <PromptToVideoView
          scenes={scenes}
          onUpdateScenes={setScenes}
          session={session}
          voices={voices}
          initialEngine={presetEngine}
          onExportStoryboard={(title, s) => handleExportPackage(title, s)}
        />
      )}

      {route === 'billing' && (
        <SubscriptionPlansView session={session} onSelectPlan={handleSelectPlan} />
      )}

      {route !== 'home' &&
        route !== 'create-video' &&
        route !== 'video-gen' &&
        route !== 'billing' && (
          <SecondaryStudiosView
            route={route}
            session={session}
            projects={projects}
            scenes={scenes}
            characters={characters}
            voices={voices}
            onNavigate={(r) => handleNavigate(r)}
            onUpdateScenes={setScenes}
            onAddCharacter={(c) => setCharacters((prev) => [c, ...prev])}
            onToggleCharacterLock={(id) =>
              setCharacters((prev) =>
                prev.map((c) => (c.id === id ? { ...c, locked: !c.locked } : c)),
              )
            }
            onExportProject={(proj) => handleExportPackage(proj.title, proj)}
            onSignOut={() => setRoute('sign-in')}
          />
        )}
    </StudioShell>
  );
}
