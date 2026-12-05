import { useState } from 'react';
import {
  CharacterProfile,
  ProjectItem,
  StudioRoute,
  UserSession,
  VoiceProfile,
} from '../types/studio';
import { StudioImage } from './StudioImage';

interface DashboardViewProps {
  session: UserSession;
  projects: ProjectItem[];
  characters: CharacterProfile[];
  voices: VoiceProfile[];
  onNavigate: (route: StudioRoute, options?: { presetEngine?: string; projectId?: string }) => void;
  onUpdateProject: (id: string, patch: Partial<ProjectItem>) => void;
  onExportProject: (project: ProjectItem) => void;
}

export function DashboardView({
  session,
  projects,
  characters,
  voices,
  onNavigate,
  onUpdateProject,
  onExportProject,
}: DashboardViewProps) {
  const [inspectQueueOpen, setInspectQueueOpen] = useState(false);
  const [playingVoiceId, setPlayingVoiceId] = useState<string | null>(null);

  const activeRender = projects.find((p) => p.id === 'monsoon-ep4') ?? projects[0];
  const mobileFeatured = projects.find((p) => p.id === 'quantum-kids') ?? projects[0];
  const progressValue = activeRender?.progress ?? 74;

  function handleVoicePreview(voice: VoiceProfile) {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      if (playingVoiceId === voice.id) {
        setPlayingVoiceId(null);
        return;
      }
      const utterance = new SpeechSynthesisUtterance(voice.sampleLine);
      utterance.lang = voice.langCode;
      utterance.rate = 0.96;
      utterance.onend = () => setPlayingVoiceId(null);
      utterance.onerror = () => setPlayingVoiceId(null);
      setPlayingVoiceId(voice.id);
      window.speechSynthesis.speak(utterance);
    } else {
      setPlayingVoiceId((prev) => (prev === voice.id ? null : voice.id));
    }
  }

  function handleProjectAction(project: ProjectItem) {
    if (project.actionLabel === 'Export MP4') {
      onExportProject(project);
      return;
    }
    if (project.actionLabel === 'Approve Scenes') {
      onUpdateProject(project.id, {
        statusLabel: 'Approved · Ready',
        statusVariant: 'success',
        actionLabel: 'Open Editor',
        progress: 100,
      });
      onNavigate('storyboard', { projectId: project.id });
      return;
    }
    onNavigate(project.targetRoute, { projectId: project.id });
  }

  return (
    <main className="p-gutter-md lg:p-gutter-lg max-w-[1360px] w-full mx-auto flex flex-col gap-gutter-lg lg:gap-gutter-xl pb-gutter-xl">
      {/* Mobile Hero & Primary CTA (matching CreateVerse_AI___Mobile_Dashboard.html) */}
      <section className="lg:hidden rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-display text-display-lg-mobile text-light-on-surface dark:text-dark-on-surface text-balance">
            Turn any idea into a finished video
          </h1>
          <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
            Script, storyboard, consistent characters, Kling motion, and multi-track sound in one
            studio.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('create-video')}
          className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-3 rounded bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-lg cursor-pointer"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            movie_edit
          </span>
          <span>Create Video</span>
        </button>
      </section>

      {/* Mobile Compact Metrics Grid (2x2) */}
      <section aria-label="Studio stats" className="lg:hidden grid grid-cols-2 gap-gutter-sm">
        <article className="rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {session.isOwner ? 'Owner Access' : 'Studio Plan'}
          </span>
          <p className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            {session.isOwner ? 'Free' : session.planName}
          </p>
          <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {session.isOwner ? 'All features unlocked' : `${session.creditsRemaining} credits left`}
          </span>
        </article>

        <article className="rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Active Render
          </span>
          <p className="font-headline text-headline-md text-light-secondary dark:text-dark-secondary tabular-nums">
            {progressValue}%
          </p>
          <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Scene 6 of 8
          </span>
        </article>
      </section>

      {/* Desktop Hero Idea-to-Video Quick Launcher */}
      <section
        aria-labelledby="quick-create-heading"
        className="hidden lg:flex rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg flex-col gap-gutter-md"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs max-w-prose">
            <h2
              id="quick-create-heading"
              className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance"
            >
              Turn any idea into a finished video
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              Start with a topic, script, or blog URL. CreateVerse AI plans scenes, locks character
              identity, directs audio, and renders up to 10 minutes.
            </p>
          </div>
          <div className="flex items-center gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('video-gen', { presetEngine: 'Kling 1.6 Motion' })}
              className="inline-flex items-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-label text-label-md hover:opacity-90 transition-opacity duration-state-change cursor-pointer whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                video_stable
              </span>
              <span>Kling Motion Studio</span>
            </button>
          </div>
        </div>

        {/* 4 Quick-Start Workflow Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch">
          <button
            type="button"
            onClick={() => onNavigate('script-writer')}
            className="text-left h-full rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-xs hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors duration-state-change cursor-pointer"
          >
            <div className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-[20px] text-light-primary dark:text-dark-primary"
                aria-hidden="true"
              >
                auto_stories
              </span>
              <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                Idea to Script
              </h3>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Scene-by-scene narration in 12+ languages.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('video-gen')}
            className="text-left h-full rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-xs hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors duration-state-change cursor-pointer"
          >
            <div className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-[20px] text-light-secondary dark:text-dark-secondary"
                aria-hidden="true"
              >
                animation
              </span>
              <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                Image to Video
              </h3>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Kling camera paths, motion brush &amp; keyframes.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('voice-studio')}
            className="text-left h-full rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-xs hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors duration-state-change cursor-pointer"
          >
            <div className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-[20px] text-light-primary dark:text-dark-primary"
                aria-hidden="true"
              >
                record_voice_over
              </span>
              <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                Avatar &amp; Lip-Sync
              </h3>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Multilingual presenters with expressive voices.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('character-studio')}
            className="text-left h-full rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-xs hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors duration-state-change cursor-pointer"
          >
            <div className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-[20px] text-light-secondary dark:text-dark-secondary"
                aria-hidden="true"
              >
                diversity_3
              </span>
              <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                Character Lock
              </h3>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Keep faces, wardrobes &amp; voices consistent.
            </p>
          </button>
        </div>
      </section>

      {/* Desktop Studio Metrics: Credits, Subscription, Usage Stats */}
      <section
        aria-label="Account and usage metrics"
        className="hidden lg:grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch"
      >
        <article className="h-full rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col justify-between gap-gutter-sm">
          <header className="flex items-center justify-between">
            <h3 className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {session.isOwner ? 'Owner Credits' : 'Studio Credits'}
            </h3>
            <span
              className="material-symbols-outlined text-[20px] text-light-primary dark:text-dark-primary"
              aria-hidden="true"
            >
              bolt
            </span>
          </header>
          <div className="flex flex-col gap-gutter-xs">
            <p className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {session.creditsRemaining}
            </p>
            <div className="w-full h-1.5 rounded-full bg-light-surface-container-highest dark:bg-dark-surface-container-highest overflow-hidden">
              <div className="h-full w-full rounded-full bg-light-primary-container dark:bg-dark-primary-container" />
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {session.isOwner
                ? 'Owner bypass · ₹0 studio billing'
                : `${session.planName} cycle credits`}
            </p>
          </div>
        </article>

        <article className="h-full rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col justify-between gap-gutter-sm">
          <header className="flex items-center justify-between">
            <h3 className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Account Tier
            </h3>
            <span
              className="material-symbols-outlined text-[20px] text-light-secondary dark:text-dark-secondary"
              aria-hidden="true"
            >
              workspace_premium
            </span>
          </header>
          <div className="flex flex-col gap-gutter-xs">
            <p className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
              {session.planName}
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {session.isOwner
                ? 'All Pro & Kling features unlocked'
                : 'Upgrade via Razorpay anytime'}
            </p>
          </div>
        </article>

        <article className="h-full rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col justify-between gap-gutter-sm">
          <header className="flex items-center justify-between">
            <h3 className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Videos Rendered
            </h3>
            <span
              className="material-symbols-outlined text-[20px] text-light-primary dark:text-dark-primary"
              aria-hidden="true"
            >
              movie
            </span>
          </header>
          <div className="flex flex-col gap-gutter-xs">
            <p className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
              14{' '}
              <span className="font-mono text-mono-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                videos
              </span>
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              48m 20s total runtime this cycle
            </p>
          </div>
        </article>

        <article className="h-full rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col justify-between gap-gutter-sm">
          <header className="flex items-center justify-between">
            <h3 className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Render Queue
            </h3>
            <span
              role="status"
              className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-mono text-mono-sm tabular-nums"
            >
              2
            </span>
          </header>
          <div className="flex flex-col gap-gutter-xs">
            <p className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {progressValue}%
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Scene 6/8 · ~1m 40s remaining
            </p>
          </div>
        </article>
      </section>

      {/* Mobile Active Generation Progress */}
      <section className="lg:hidden rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between gap-gutter-sm">
          <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
            {activeRender.title}
          </h2>
          <span
            role="status"
            className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-label text-label-sm whitespace-nowrap"
          >
            {progressValue === 100 ? 'Complete' : 'Rendering'}
          </span>
        </div>
        <div className="w-full h-1.5 rounded-full bg-light-surface-container-highest dark:bg-dark-surface-container-highest overflow-hidden">
          <div
            className="h-full rounded-full bg-light-secondary-container dark:bg-dark-secondary-container transition-all duration-state-change"
            style={{ width: `${progressValue}%` }}
          />
        </div>
        <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Kling Motion + Hindi Narration · 42 / 55 cr
        </p>
      </section>

      {/* Desktop Video Generation Progress Banner */}
      <section
        aria-labelledby="render-progress-heading"
        className="hidden lg:flex rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex-col lg:flex-row lg:items-center justify-between gap-gutter-md"
      >
        <div className="flex items-start gap-gutter-md">
          <div className="w-24 aspect-video rounded overflow-hidden shrink-0 bg-light-surface-container-high dark:bg-dark-surface-container-high">
            <StudioImage
              src={activeRender.thumbnail}
              alt="Monsoon Mythology Episode 4 preview frame"
            />
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <div className="flex items-center gap-gutter-sm">
              <h2
                id="render-progress-heading"
                className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface"
              >
                {activeRender.title}
              </h2>
              <span
                role="status"
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-label text-label-sm tabular-nums"
              >
                {progressValue === 100 ? 'Ready 1080p' : `Rendering ${progressValue}%`}
              </span>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Assembling Scene 6 of 8 · Kling Motion + Hindi Narration + Ducking Audio Mix · 42 / 55
              cr used
            </p>
            <div className="w-full max-w-md h-1.5 rounded-full bg-light-surface-container-highest dark:bg-dark-surface-container-highest overflow-hidden">
              <div
                className="h-full rounded-full bg-light-secondary-container dark:bg-dark-secondary-container transition-all duration-state-change"
                style={{ width: `${progressValue}%` }}
              />
            </div>
          </div>
        </div>
        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={() => setInspectQueueOpen((prev) => !prev)}
            className="px-gutter-md py-2 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-label text-label-md hover:bg-light-surface-container-highest dark:hover:bg-dark-surface-container-highest transition-colors duration-state-change cursor-pointer whitespace-nowrap"
          >
            {inspectQueueOpen ? 'Hide Queue' : 'Inspect Queue'}
          </button>
        </div>
      </section>

      {/* Expandable Render Queue Inspector */}
      {inspectQueueOpen && (
        <section
          aria-label="Render Queue Details"
          className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-sm"
        >
          <div className="flex items-center justify-between gap-gutter-sm">
            <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
              Active Render Queue (2 Jobs)
            </h3>
            <div className="flex items-center gap-gutter-sm">
              {progressValue < 100 && (
                <button
                  type="button"
                  onClick={() =>
                    onUpdateProject(activeRender.id, {
                      progress: 100,
                      statusLabel: 'Ready 1080p',
                      statusVariant: 'success',
                      actionLabel: 'Export MP4',
                    })
                  }
                  className="px-gutter-sm py-1.5 rounded bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-label text-label-sm cursor-pointer"
                >
                  Boost to 100%
                </button>
              )}
              <button
                type="button"
                onClick={() => setInspectQueueOpen(false)}
                className="px-gutter-sm py-1.5 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface font-label text-label-sm cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm">
            <div className="p-gutter-sm rounded bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between">
              <div>
                <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  1. Monsoon Mythology Ep. 4
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Kling 1.6 Motion · 1080p H.264 · Scene 6/8
                </p>
              </div>
              <span className="font-mono text-mono-md text-light-secondary dark:text-dark-secondary tabular-nums">
                {progressValue}%
              </span>
            </div>
            <div className="p-gutter-sm rounded bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between">
              <div>
                <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  2. 50s Morning Yoga Flow
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Sora Storyboard + Kavya Voice · 5 shots
                </p>
              </div>
              <span className="font-mono text-mono-md text-success tabular-nums">READY</span>
            </div>
          </div>
        </section>
      )}

      {/* Mobile Recent Project Card */}
      <section className="lg:hidden flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between">
          <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
            Recent Projects
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="font-label text-label-md text-light-primary dark:text-dark-primary cursor-pointer"
          >
            View all
          </button>
        </div>

        <article className="rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden flex flex-col">
          <div className="relative aspect-video">
            <StudioImage src={mobileFeatured.thumbnail} alt={mobileFeatured.title} />
            <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-dark-surface-container-lowest text-dark-on-surface font-mono text-mono-sm tabular-nums">
              {mobileFeatured.duration}
            </span>
          </div>
          <div className="p-gutter-md flex items-center justify-between gap-gutter-sm">
            <div>
              <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                {mobileFeatured.title}
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {mobileFeatured.language} · {mobileFeatured.aspectRatio} · 1080p Ready
              </p>
            </div>
            <button
              type="button"
              onClick={() => onExportProject(mobileFeatured)}
              className="px-gutter-sm py-1.5 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface font-label text-label-sm cursor-pointer"
            >
              Export
            </button>
          </div>
        </article>
      </section>

      {/* Desktop Recent Projects */}
      <section aria-labelledby="recent-projects-heading" className="hidden lg:flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-md">
          <h2
            id="recent-projects-heading"
            className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
          >
            Recent Projects
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="font-label text-label-md text-light-primary dark:text-dark-primary hover:underline cursor-pointer"
          >
            View all projects
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {projects.slice(0, 3).map((project) => {
            const badgeStyle =
              project.statusVariant === 'success'
                ? 'bg-success text-on-success'
                : project.statusVariant === 'warning'
                  ? 'bg-warning text-on-warning'
                  : 'bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container';

            return (
              <article
                key={project.id}
                className="h-full rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-video bg-light-surface-container-high dark:bg-dark-surface-container-high">
                    <StudioImage src={project.thumbnail} alt={`${project.title} thumbnail`} />
                    <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-dark-surface-container-lowest text-dark-on-surface font-mono text-mono-sm tabular-nums">
                      {project.duration}
                    </span>
                  </div>
                  <div className="p-gutter-md flex flex-col gap-gutter-xs">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                        {project.title}
                      </h3>
                      <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                        {project.aspectRatio}
                      </span>
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {project.language} · {project.genre} · {project.scenesCount} scenes
                    </p>
                  </div>
                </div>
                <footer className="px-gutter-md py-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between">
                  <span
                    role="status"
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-label-sm ${badgeStyle}`}
                  >
                    {project.statusLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleProjectAction(project)}
                    className="font-label text-label-md text-light-primary dark:text-dark-primary hover:underline cursor-pointer"
                  >
                    {project.actionLabel}
                  </button>
                </footer>
              </article>
            );
          })}
        </div>
      </section>

      {/* Mobile Saved Characters & Voices Strip */}
      <section className="lg:hidden flex flex-col gap-gutter-sm">
        <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
          Characters &amp; Voices
        </h2>
        <div className="grid grid-cols-3 gap-gutter-sm">
          {characters.slice(0, 3).map((char) => (
            <button
              key={char.id}
              type="button"
              onClick={() => onNavigate('character-studio')}
              className="rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-sm flex flex-col items-center text-center gap-gutter-xs cursor-pointer"
            >
              <div className="w-12 h-12 rounded-full overflow-hidden">
                <StudioImage src={char.avatar} alt={char.name} fallbackIcon="face" />
              </div>
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                {char.name.split(' ')[0]}
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {char.language}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Desktop Saved Characters & Saved Voice Profiles (2-Column Split) */}
      <section
        aria-label="Saved studio assets"
        className="hidden lg:grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch"
      >
        {/* Saved Characters */}
        <div className="rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
              Saved Characters
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('character-studio')}
              className="font-label text-label-md text-light-primary dark:text-dark-primary hover:underline cursor-pointer"
            >
              Manage
            </button>
          </div>
          <div className="flex flex-col gap-gutter-sm">
            {characters.slice(0, 3).map((char) => (
              <div
                key={char.id}
                className="flex items-center justify-between gap-gutter-sm p-gutter-sm rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant"
              >
                <div className="flex items-center gap-gutter-sm">
                  <div className="w-11 h-11 rounded-full overflow-hidden shrink-0">
                    <StudioImage
                      src={char.avatar}
                      alt={`${char.name} portrait`}
                      fallbackIcon="face"
                    />
                  </div>
                  <div>
                    <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                      {char.name}
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {char.details}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {char.locked ? 'LOCKED' : 'DRAFT'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Saved Voice Profiles */}
        <div className="rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
              Saved Voice Profiles
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('voice-studio')}
              className="font-label text-label-md text-light-primary dark:text-dark-primary hover:underline cursor-pointer"
            >
              Voice Studio
            </button>
          </div>
          <div className="flex flex-col gap-gutter-sm">
            {voices.slice(0, 3).map((voice) => {
              const isPlaying = playingVoiceId === voice.id;
              return (
                <div
                  key={voice.id}
                  className="flex items-center justify-between gap-gutter-sm p-gutter-sm rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant"
                >
                  <div className="flex items-center gap-gutter-sm">
                    <div
                      className={`w-11 h-11 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high flex items-center justify-center shrink-0 ${
                        voice.accentTone === 'secondary'
                          ? 'text-light-secondary dark:text-dark-secondary'
                          : 'text-light-primary dark:text-dark-primary'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                        {isPlaying ? 'volume_up' : 'graphic_eq'}
                      </span>
                    </div>
                    <div>
                      <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                        {voice.name}
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {voice.details}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleVoicePreview(voice)}
                    aria-label={`Preview ${voice.name} voice`}
                    className={`px-gutter-sm py-1.5 rounded font-label text-label-sm hover:opacity-90 cursor-pointer whitespace-nowrap ${
                      isPlaying
                        ? 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container'
                        : 'bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface'
                    }`}
                  >
                    {isPlaying ? 'Stop' : 'Preview'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
