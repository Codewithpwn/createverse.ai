import { useEffect, useState } from 'react';
import { StudioScene, UserSession, VoiceProfile } from '../types/studio';
import { StudioImage } from './StudioImage';

interface PromptToVideoViewProps {
  scenes: StudioScene[];
  onUpdateScenes: (nextScenes: StudioScene[]) => void;
  session: UserSession;
  voices: VoiceProfile[];
  initialEngine?: string;
  onExportStoryboard: (title: string, scenes: StudioScene[]) => void;
}

const CAMERA_PRESETS = ['Slow Dolly In', '360° Orbit', 'Motion Brush'];

export function PromptToVideoView({
  scenes,
  onUpdateScenes,
  session,
  voices,
  initialEngine = 'Sora Storyboard',
  onExportStoryboard,
}: PromptToVideoViewProps) {
  const [promptText, setPromptText] = useState(
    'Create a 50-second calm morning yoga video showing 5 positions: Mountain Pose, Downward Dog, Warrior II, Tree Pose, and Child\'s Pose.',
  );
  const [engine, setEngine] = useState(initialEngine);
  const [durationSec, setDurationSec] = useState(50);
  const [cameraMotion, setCameraMotion] = useState('Slow Dolly In');
  const [selectedVoiceIdx, setSelectedVoiceIdx] = useState(1);
  const [projectTitle, setProjectTitle] = useState('Morning Yoga Flow');

  const [sec, setSec] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [statusPill, setStatusPill] = useState('Ready · Sora + Higgsfield + ElevenLabs');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isRemixing, setIsRemixing] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  useEffect(() => {
    if (initialEngine) {
      setEngine(initialEngine);
    }
  }, [initialEngine]);

  const totalSec = scenes.reduce((acc, item) => acc + item.durationSec, 0) || 50;
  const perShot = scenes[0]?.durationSec || 10;
  const activeIdx = Math.min(scenes.length - 1, Math.floor(sec / perShot));
  const activeShot = scenes[activeIdx] ?? scenes[0];
  const currentVoice = voices[selectedVoiceIdx] ?? voices[0];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setSec((prev) => {
        if (prev + 1 >= totalSec) {
          setIsPlaying(false);
          return totalSec;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPlaying, totalSec]);

  function formatTime(value: number) {
    const mm = String(Math.floor(value / 60)).padStart(2, '0');
    const ss = String(value % 60).padStart(2, '0');
    return `${mm}:${ss}`;
  }

  async function handleGeneratePreview() {
    setApiError(null);
    setIsGenerating(true);
    setIsPlaying(false);

    try {
      const response = await fetch('/api/studio/generate-storyboard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: promptText,
          engine,
          durationSeconds: durationSec,
          cameraMotion,
          voiceName: currentVoice.name.split('·')[0].trim(),
          language: currentVoice.details.split('·')[0].trim(),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Unable to generate video storyboard.');
      }

      const generatedShots: StudioScene[] = (data.shots || []).map(
        (
          shot: {
            sceneNumber: number;
            title: string;
            subtitle: string;
            caption: string;
            cameraCue: string;
          },
          index: number,
        ) => {
          const fallbackImg = scenes[index % scenes.length]?.img ?? scenes[0].img;
          const shotDuration = data.perShot || 10;
          const start = index * shotDuration;
          const end = start + shotDuration;
          return {
            id: `gen-${Date.now()}-${index}`,
            sceneNumber: shot.sceneNumber || index + 1,
            title: `${shot.sceneNumber || index + 1}. ${shot.title}`,
            subtitle: shot.subtitle,
            badge: `Scene ${shot.sceneNumber || index + 1} · ${shot.title}`,
            caption: shot.caption,
            cameraCue: shot.cameraCue || cameraMotion,
            timeRange: `${formatTime(start)}–${formatTime(end)}`,
            durationSec: shotDuration,
            img: fallbackImg,
          };
        },
      );

      if (generatedShots.length > 0) {
        onUpdateScenes(generatedShots);
        if (data.projectTitle) {
          setProjectTitle(data.projectTitle);
        }
        setSec(0);
        setStatusPill(
          session.isOwner
            ? `Preview Built · ${engine} (0 cr Owner)`
            : `Preview Built · ${engine}`,
        );
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Storyboard generation error.';
      setApiError(message);
    } finally {
      setIsGenerating(false);
    }
  }

  async function handleRemixScene() {
    if (!activeShot) return;
    setApiError(null);
    setIsRemixing(true);
    try {
      const response = await fetch('/api/studio/remix-scene', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sceneTitle: activeShot.title,
          currentCaption: activeShot.caption,
          engine,
          cameraMotion,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Scene remix failed.');
      }

      const next = scenes.map((s, idx) =>
        idx === activeIdx
          ? {
              ...s,
              title: `${idx + 1}. ${data.title}`,
              subtitle: data.subtitle,
              badge: `Scene ${idx + 1} · ${data.title}`,
              caption: data.caption,
              cameraCue: data.cameraCue || cameraMotion,
            }
          : s,
      );
      onUpdateScenes(next);
      setStatusPill(`Remixed Scene ${activeIdx + 1} · ${engine}`);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Scene remix error.';
      setApiError(message);
    } finally {
      setIsRemixing(false);
    }
  }

  function handleExtend10s() {
    const nextNum = scenes.length + 1;
    const start = totalSec;
    const end = totalSec + 10;
    const baseImg = scenes[(nextNum - 1) % scenes.length]?.img ?? scenes[0].img;
    const extraScene: StudioScene = {
      id: `ext-${Date.now()}`,
      sceneNumber: nextNum,
      title: `${nextNum}. Closing Breath`,
      subtitle: 'Extended Shot · Calm Outro',
      badge: `Scene ${nextNum} · Closing Breath`,
      caption: `Extended 10s shot with ${cameraMotion} and soft ambient fade-out.`,
      cameraCue: cameraMotion,
      timeRange: `${formatTime(start)}–${formatTime(end)}`,
      durationSec: 10,
      img: baseImg,
    };
    onUpdateScenes([...scenes, extraScene]);
    setStatusPill(`Extended +10s · ${nextNum} Shots`);
  }

  return (
    <main className="p-gutter-md lg:p-gutter-lg max-w-[1360px] w-full mx-auto flex flex-col gap-gutter-lg pb-gutter-xl">
      {apiError && (
        <div
          role="alert"
          className="rounded-md bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container p-gutter-md flex items-center justify-between gap-gutter-md"
        >
          <span className="font-body text-body-md">{apiError}</span>
          <button
            type="button"
            onClick={() => setApiError(null)}
            className="font-label text-label-sm underline cursor-pointer shrink-0"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Prompt Composer + Live Video Stage (12-col split) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        {/* Left: Multi-Engine Prompt Controls (5 cols) */}
        <div className="lg:col-span-5 rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm">
            <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
              Prompt &amp; Engine Controls
            </h2>
            <span className="font-mono text-mono-sm text-success whitespace-nowrap">
              {session.isOwner ? 'OWNER FREE (0 CR)' : `${session.creditsRemaining} CR LEFT`}
            </span>
          </div>

          {/* Prompt Input */}
          <div className="flex flex-col gap-gutter-xs">
            <label
              htmlFor="video-prompt"
              className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
            >
              Video Prompt (GLM-5 Story Expansion)
            </label>
            <textarea
              id="video-prompt"
              rows={3}
              value={promptText}
              onChange={(e) => setPromptText(e.target.value)}
              className="w-full rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-body-md p-gutter-sm focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
            />
          </div>

          {/* Video Engine & Duration */}
          <div className="grid grid-cols-2 gap-gutter-sm">
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="video-engine"
                className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
              >
                Video Engine
              </label>
              <select
                id="video-engine"
                value={engine}
                onChange={(e) => setEngine(e.target.value)}
                className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-body-sm py-2 px-gutter-sm"
              >
                <option value="Sora Storyboard">Sora Storyboard</option>
                <option value="Higgsfield Cinema">Higgsfield Cinema</option>
                <option value="Kling 1.6 Motion">Kling 1.6 Motion</option>
              </select>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="duration-select"
                className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
              >
                Duration
              </label>
              <select
                id="duration-select"
                value={durationSec}
                onChange={(e) => setDurationSec(Number(e.target.value))}
                className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-body-sm py-2 px-gutter-sm"
              >
                <option value={50}>50 seconds (5 shots)</option>
                <option value={30}>30 seconds</option>
                <option value={180}>3 minutes</option>
                <option value={600}>10 minutes</option>
              </select>
            </div>
          </div>

          {/* Higgsfield Camera Motion Presets */}
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Higgsfield Camera &amp; Motion
            </span>
            <div className="grid grid-cols-3 gap-gutter-xs">
              {CAMERA_PRESETS.map((preset) => {
                const active = cameraMotion === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setCameraMotion(preset)}
                    className={`px-gutter-sm py-1.5 rounded font-label text-label-sm cursor-pointer transition-colors duration-state-change whitespace-nowrap ${
                      active
                        ? 'bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container'
                        : 'bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface'
                    }`}
                  >
                    {preset}
                  </button>
                );
              })}
            </div>
          </div>

          {/* ElevenLabs Voice & SFX */}
          <div className="p-gutter-sm rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                ElevenLabs Voice &amp; SFX
              </span>
              <button
                type="button"
                onClick={() => setSelectedVoiceIdx((prev) => (prev + 1) % voices.length)}
                className="font-mono text-mono-sm text-light-primary dark:text-dark-primary hover:underline cursor-pointer"
              >
                Switch Voice ({voices.length})
              </button>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Voice: {currentVoice.name} · Stability 78% · Auto-Ducking SFX
            </p>
          </div>

          {/* Generate CTA */}
          <button
            type="button"
            onClick={handleGeneratePreview}
            disabled={isGenerating}
            className="w-full py-2.5 px-gutter-md rounded bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-lg hover:opacity-90 disabled:opacity-60 transition-opacity duration-state-change cursor-pointer flex items-center justify-center gap-gutter-sm"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              auto_awesome
            </span>
            <span>{isGenerating ? 'Expanding Storyboard…' : 'Generate Video Preview'}</span>
          </button>
        </div>

        {/* Right: Sora Storyboard & Live Preview Stage (7 cols) */}
        <div className="lg:col-span-7 rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden flex flex-col">
          <div className="relative aspect-video bg-dark-surface-container-lowest">
            <StudioImage src={activeShot.img} alt={activeShot.title} />
            <div className="absolute inset-x-0 bottom-0 p-gutter-md bg-dark-surface-container-lowest/95 flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="px-2.5 py-0.5 rounded-full bg-dark-secondary-container text-dark-on-secondary-container font-label text-label-sm truncate">
                  {statusPill}
                </span>
                <span className="font-mono text-mono-sm text-dark-on-surface tabular-nums shrink-0">
                  {formatTime(sec)} / {formatTime(totalSec)}
                </span>
              </div>
              <p className="font-body text-body-md text-dark-on-surface">
                {activeShot.badge} — {activeShot.caption}
              </p>
            </div>
          </div>

          {/* Sora Actions: Remix, Extend, Play */}
          <div className="p-gutter-md flex flex-wrap items-center justify-between gap-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <button
                type="button"
                onClick={() => {
                  if (isPlaying) {
                    setIsPlaying(false);
                  } else {
                    if (sec >= totalSec) setSec(0);
                    setIsPlaying(true);
                  }
                }}
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-label text-label-md cursor-pointer whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  {isPlaying ? 'pause' : 'play_arrow'}
                </span>
                <span>{isPlaying ? 'Pause' : 'Play Preview'}</span>
              </button>
              <button
                type="button"
                onClick={handleRemixScene}
                disabled={isRemixing}
                className="px-gutter-sm py-2 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface font-label text-label-sm cursor-pointer disabled:opacity-60 whitespace-nowrap"
              >
                {isRemixing ? 'Remixing…' : 'Sora Remix'}
              </button>
              <button
                type="button"
                onClick={handleExtend10s}
                className="px-gutter-sm py-2 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface font-label text-label-sm cursor-pointer whitespace-nowrap"
              >
                Extend +10s
              </button>
            </div>
            <button
              type="button"
              onClick={() => onExportStoryboard(projectTitle, scenes)}
              className="font-body text-body-sm text-light-primary dark:text-dark-primary hover:underline cursor-pointer"
            >
              1080p MP4 export via FastAPI + FFmpeg
            </button>
          </div>
        </div>
      </section>

      {/* Multi-Shot Storyboard Strip */}
      <section
        aria-label="Storyboard shots"
        className="rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-sm"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
            Sora &amp; GLM-5 Scene Timeline
          </h2>
          <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
            {scenes.length} SHOTS × {perShot}S
          </span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-gutter-sm">
          {scenes.map((shot, idx) => {
            const selected = idx === activeIdx;
            return (
              <button
                key={shot.id}
                type="button"
                onClick={() => setSec(idx * perShot)}
                className={`text-left rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border p-gutter-xs flex flex-col gap-gutter-xs cursor-pointer transition-colors duration-state-change ${
                  selected
                    ? 'border-light-primary dark:border-dark-primary'
                    : 'border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high'
                }`}
              >
                <div className="w-full aspect-video rounded-sm overflow-hidden">
                  <StudioImage src={shot.img} alt={shot.title} />
                </div>
                <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface truncate w-full">
                  {shot.title}
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
}
