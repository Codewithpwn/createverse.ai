import { useEffect, useRef, useState } from 'react';
import { StudioScene, UserSession } from '../types/studio';
import { StudioImage } from './StudioImage';

interface YogaStudioViewProps {
  scenes: StudioScene[];
  session: UserSession;
  onExportStoryboard: () => void;
}

export function YogaStudioView({ scenes, session, onExportStoryboard }: YogaStudioViewProps) {
  const [currentSec, setCurrentSec] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [narrationOn, setNarrationOn] = useState(false);
  const lastSpokenIdx = useRef<number>(-1);

  const totalSec = scenes.length * 10 || 50;
  const activeIdx = Math.min(scenes.length - 1, Math.floor(currentSec / 10));
  const activeScene = scenes[activeIdx] ?? scenes[0];

  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      setCurrentSec((prev) => {
        if (prev + 1 >= totalSec) {
          setIsPlaying(false);
          return totalSec;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isPlaying, totalSec]);

  useEffect(() => {
    if (
      isPlaying &&
      narrationOn &&
      lastSpokenIdx.current !== activeIdx &&
      typeof window !== 'undefined' &&
      'speechSynthesis' in window
    ) {
      lastSpokenIdx.current = activeIdx;
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(activeScene.caption);
      utterance.rate = 0.94;
      window.speechSynthesis.speak(utterance);
    }
  }, [activeIdx, activeScene, isPlaying, narrationOn]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  function formatTime(sec: number) {
    const mm = String(Math.floor(sec / 60)).padStart(2, '0');
    const ss = String(sec % 60).padStart(2, '0');
    return `${mm}:${ss}`;
  }

  function handlePlayToggle() {
    if (isPlaying) {
      setIsPlaying(false);
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      return;
    }
    if (currentSec >= totalSec) {
      setCurrentSec(0);
    }
    lastSpokenIdx.current = -1;
    setIsPlaying(true);
  }

  function handleReset() {
    setIsPlaying(false);
    setCurrentSec(0);
    lastSpokenIdx.current = -1;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  function handleSelectScene(idx: number) {
    setCurrentSec(idx * 10);
    lastSpokenIdx.current = -1;
  }

  const progressPct = Math.max(4, Math.min(100, (currentSec / totalSec) * 100));

  return (
    <main className="p-gutter-md lg:p-gutter-lg max-w-[1360px] w-full mx-auto flex flex-col gap-gutter-xl pb-gutter-xl">
      {/* Interactive 50s Video Stage + Audio/Spec Sidebar */}
      <section
        aria-label="50-second video player preview"
        className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch"
      >
        {/* Video Stage (8 cols) */}
        <div className="lg:col-span-8 rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden flex flex-col">
          <div className="relative aspect-video bg-dark-surface-container-lowest">
            <StudioImage src={activeScene.img} alt={activeScene.title} />
            <div className="absolute inset-x-0 bottom-0 p-gutter-md bg-dark-surface-container-lowest/95 flex flex-col gap-gutter-xs">
              <span className="self-start px-2.5 py-0.5 rounded-full bg-dark-primary-container text-dark-on-primary-container font-label text-label-sm">
                {activeScene.badge}
              </span>
              <p className="font-body text-body-lg text-dark-on-surface">{activeScene.caption}</p>
            </div>
          </div>

          {/* Player Controls & 50s Progress Bar */}
          <div className="p-gutter-md flex flex-col gap-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant">
            <div className="flex flex-wrap items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <button
                  type="button"
                  onClick={handlePlayToggle}
                  className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-md hover:opacity-90 cursor-pointer whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    {isPlaying ? 'pause' : 'play_arrow'}
                  </span>
                  <span>{isPlaying ? 'Pause Preview' : 'Play 50s Preview'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Restart preview"
                  className="inline-flex items-center justify-center w-9 h-9 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    replay
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setNarrationOn((prev) => !prev)}
                  className={`inline-flex items-center gap-gutter-xs px-gutter-sm py-2 rounded font-label text-label-sm cursor-pointer ${
                    narrationOn
                      ? 'bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container'
                      : 'bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface'
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    {narrationOn ? 'volume_up' : 'volume_off'}
                  </span>
                  <span>{narrationOn ? 'Voice On' : 'Voice Muted'}</span>
                </button>
              </div>
              <span className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                {formatTime(currentSec)} / {formatTime(totalSec)}
              </span>
            </div>

            <div
              role="progressbar"
              aria-valuenow={currentSec}
              aria-valuemin={0}
              aria-valuemax={totalSec}
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                setCurrentSec(Math.round(ratio * totalSec));
              }}
              className="w-full h-2 rounded-full bg-light-surface-container-highest dark:bg-dark-surface-container-highest overflow-hidden cursor-pointer"
            >
              <div
                className="h-full rounded-full bg-light-secondary-container dark:bg-dark-secondary-container transition-all duration-state-change"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Production Specs & Audio Mix (4 cols) */}
        <aside className="lg:col-span-4 rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-md">
            <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
              Production Settings
            </h2>

            <div className="flex flex-col gap-gutter-sm">
              <div className="p-gutter-sm rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between">
                <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Duration
                </span>
                <span className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  50s (5 × 10s)
                </span>
              </div>
              <div className="p-gutter-sm rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between">
                <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Aspect Ratio
                </span>
                <span className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface">
                  16:9 · 1080p
                </span>
              </div>
              <div className="p-gutter-sm rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between">
                <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Narrator Voice
                </span>
                <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                  Kavya · Calm
                </span>
              </div>
              <div className="p-gutter-sm rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between">
                <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Audio Mix
                </span>
                <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                  Ambient Flute + Ducking
                </span>
              </div>
              <div className="p-gutter-sm rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between">
                <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {session.isOwner ? 'Owner Cost' : 'Render Cost'}
                </span>
                <span className="font-mono text-mono-md text-success tabular-nums">
                  {session.isOwner ? '0 cr (Free)' : '25 cr'}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Click any yoga pose card below to jump to that 10-second scene, or press Play to
              preview all 50 seconds.
            </p>
            <button
              type="button"
              onClick={onExportStoryboard}
              className="w-full py-2 px-gutter-md rounded bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-label text-label-md hover:bg-light-surface-container-highest dark:hover:bg-dark-surface-container-highest transition-colors cursor-pointer"
            >
              Export Production Manifest
            </button>
          </div>
        </aside>
      </section>

      {/* 5 Yoga Positions Storyboard (5 x 10s) */}
      <section aria-labelledby="storyboard-heading" className="flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between">
          <h2
            id="storyboard-heading"
            className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
          >
            5 Yoga Positions Storyboard
          </h2>
          <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
            50 SECONDS TOTAL
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-gutter-md items-stretch">
          {scenes.map((scene, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={scene.id}
                type="button"
                onClick={() => handleSelectScene(idx)}
                className={`text-left h-full rounded-md bg-light-surface-container dark:bg-dark-surface-container overflow-hidden flex flex-col cursor-pointer transition-colors duration-state-change ${
                  isSelected
                    ? 'border-2 border-light-primary dark:border-dark-primary'
                    : 'border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high'
                }`}
              >
                <div className="relative aspect-video w-full">
                  <StudioImage src={scene.img} alt={scene.title} />
                  <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded bg-dark-surface-container-lowest text-dark-on-surface font-mono text-mono-sm tabular-nums">
                    {scene.timeRange}
                  </span>
                </div>
                <div className="p-gutter-sm flex flex-col gap-gutter-xs">
                  <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                    {scene.title}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {scene.subtitle}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
}
