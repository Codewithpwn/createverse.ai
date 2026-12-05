import { FormEvent, useState } from 'react';
import { DESIGN_IMAGES } from '../data/studioData';
import {
  CharacterProfile,
  ProjectItem,
  ScriptScene,
  StudioRoute,
  StudioScene,
  UserSession,
  VoiceProfile,
} from '../types/studio';
import { StudioImage } from './StudioImage';

interface SecondaryStudiosViewProps {
  route: StudioRoute;
  session: UserSession;
  projects: ProjectItem[];
  scenes: StudioScene[];
  characters: CharacterProfile[];
  voices: VoiceProfile[];
  onNavigate: (route: StudioRoute) => void;
  onUpdateScenes: (next: StudioScene[]) => void;
  onAddCharacter: (char: CharacterProfile) => void;
  onToggleCharacterLock: (id: string) => void;
  onExportProject: (project: ProjectItem) => void;
  onSignOut: () => void;
}

export function SecondaryStudiosView({
  route,
  session,
  projects,
  scenes,
  characters,
  voices,
  onNavigate,
  onUpdateScenes,
  onAddCharacter,
  onToggleCharacterLock,
  onExportProject,
  onSignOut,
}: SecondaryStudiosViewProps) {
  // Script Writer state
  const [topic, setTopic] = useState('Morning Sun Salutation & Breath Awareness');
  const [language, setLanguage] = useState('English');
  const [tone, setTone] = useState('Calm & Documentary');
  const [scriptResult, setScriptResult] = useState<{
    title: string;
    language: string;
    scenes: ScriptScene[];
  } | null>(null);
  const [scriptLoading, setScriptLoading] = useState(false);
  const [scriptError, setScriptError] = useState<string | null>(null);

  // Character Studio state
  const [newCharName, setNewCharName] = useState('');
  const [newCharRole, setNewCharRole] = useState('');
  const [newCharLang, setNewCharLang] = useState('Hindi');

  // Voice Studio state
  const [speechText, setSpeechText] = useState(voices[0]?.sampleLine || '');
  const [selectedVoiceId, setSelectedVoiceId] = useState(voices[0]?.id || 'aarav');
  const [voiceSpeed, setVoiceSpeed] = useState(1.0);
  const [duckingEnabled, setDuckingEnabled] = useState(true);

  // Projects Filter state
  const [projectSearch, setProjectSearch] = useState('');

  // Sound Studio state
  const [ambientMix, setAmbientMix] = useState('Bansuri Flute & Morning Rain');
  const [lufsTarget, setLufsTarget] = useState('-14 LUFS');

  async function handleGenerateScript(e: FormEvent) {
    e.preventDefault();
    setScriptError(null);
    setScriptLoading(true);
    try {
      const res = await fetch('/api/studio/generate-script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, language, tone, targetDuration: '50 seconds' }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to draft script.');
      setScriptResult(data);
    } catch (err) {
      setScriptError(err instanceof Error ? err.message : 'Script generation failed.');
    } finally {
      setScriptLoading(false);
    }
  }

  function handleSpeakTest() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(speechText);
    utterance.rate = voiceSpeed;
    window.speechSynthesis.speak(utterance);
  }

  function handleCreateCharacter(e: FormEvent) {
    e.preventDefault();
    if (!newCharName.trim()) return;
    onAddCharacter({
      id: `char-${Date.now()}`,
      name: `${newCharName.trim()} — ${newCharRole.trim() || 'Presenter'}`,
      role: newCharRole.trim() || 'Presenter',
      details: `Locked Sheet · ${newCharLang} · Studio Lighting`,
      language: newCharLang,
      avatar: DESIGN_IMAGES.charArjun,
      locked: true,
    });
    setNewCharName('');
    setNewCharRole('');
  }

  if (route === 'script-writer') {
    return (
      <main className="p-gutter-md lg:p-gutter-lg max-w-[1360px] w-full mx-auto flex flex-col gap-gutter-lg pb-gutter-xl">
        <section className="rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <div>
              <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
                AI Script Writer
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Draft scene-by-scene narration scripts in English, Hindi, or Marathi.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('video-gen')}
              className="px-gutter-md py-2 rounded bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-label text-label-md cursor-pointer"
            >
              Open Prompt-to-Video
            </button>
          </div>

          <form onSubmit={handleGenerateScript} className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md">
            <div className="md:col-span-6 flex flex-col gap-gutter-xs">
              <label className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                Topic, Story Idea, or Article URL
              </label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                required
                className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant px-gutter-sm py-2.5 text-light-on-surface dark:text-dark-on-surface font-body text-body-md"
              />
            </div>
            <div className="md:col-span-3 flex flex-col gap-gutter-xs">
              <label className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                Language
              </label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant px-gutter-sm py-2.5 text-light-on-surface dark:text-dark-on-surface font-body text-body-md"
              >
                <option>English</option>
                <option>Hindi</option>
                <option>Marathi</option>
              </select>
            </div>
            <div className="md:col-span-3 flex flex-col gap-gutter-xs">
              <label className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                Tone
              </label>
              <select
                value={tone}
                onChange={(e) => setTone(e.target.value)}
                className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant px-gutter-sm py-2.5 text-light-on-surface dark:text-dark-on-surface font-body text-body-md"
              >
                <option>Calm &amp; Documentary</option>
                <option>Energetic Commercial</option>
                <option>Mythic Storytelling</option>
              </select>
            </div>
            <div className="md:col-span-12 flex justify-end">
              <button
                type="submit"
                disabled={scriptLoading}
                className="px-gutter-lg py-2.5 rounded bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-lg cursor-pointer disabled:opacity-60"
              >
                {scriptLoading ? 'Drafting Script…' : 'Draft Scene Script'}
              </button>
            </div>
          </form>

          {scriptError && (
            <div
              role="alert"
              className="rounded bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container p-gutter-sm font-body text-body-sm"
            >
              {scriptError}
            </div>
          )}

          {scriptResult && (
            <div className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant">
              <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                {scriptResult.title} ({scriptResult.language})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                {scriptResult.scenes.map((sc) => (
                  <article
                    key={sc.sceneNumber}
                    className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                        Scene {sc.sceneNumber}: {sc.heading}
                      </span>
                      <span className="font-mono text-mono-sm text-light-secondary dark:text-dark-secondary">
                        {sc.sfx}
                      </span>
                    </div>
                    <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                      {sc.narration}
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Visual: {sc.visualCue}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          )}
        </section>
      </main>
    );
  }

  if (route === 'storyboard' || route === 'video-editor') {
    return (
      <main className="p-gutter-md lg:p-gutter-lg max-w-[1360px] w-full mx-auto flex flex-col gap-gutter-lg pb-gutter-xl">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div>
            <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
              {route === 'storyboard' ? 'Storyboard Studio' : 'Video Timeline Editor'}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Edit narration captions and camera motion across all {scenes.length} shots.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('create-video')}
            className="px-gutter-md py-2 rounded bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-md cursor-pointer"
          >
            Preview Full 50s Video
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
          {scenes.map((scene, idx) => (
            <article
              key={scene.id}
              className="rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden flex flex-col"
            >
              <div className="relative aspect-video">
                <StudioImage src={scene.img} alt={scene.title} />
                <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-dark-surface-container-lowest text-dark-on-surface font-mono text-mono-sm tabular-nums">
                  {scene.timeRange}
                </span>
              </div>
              <div className="p-gutter-md flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between">
                  <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                    {scene.title}
                  </span>
                  <span className="font-mono text-mono-sm text-light-secondary dark:text-dark-secondary">
                    {scene.cameraCue}
                  </span>
                </div>
                <textarea
                  rows={2}
                  value={scene.caption}
                  onChange={(e) => {
                    const next = scenes.map((item, i) =>
                      i === idx ? { ...item, caption: e.target.value } : item,
                    );
                    onUpdateScenes(next);
                  }}
                  className="w-full rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-xs font-body text-body-sm text-light-on-surface dark:text-dark-on-surface"
                />
              </div>
            </article>
          ))}
        </div>
      </main>
    );
  }

  if (route === 'character-studio') {
    return (
      <main className="p-gutter-md lg:p-gutter-lg max-w-[1360px] w-full mx-auto flex flex-col gap-gutter-lg pb-gutter-xl">
        <section className="rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Character Studio &amp; Identity Lock
          </h2>
          <form onSubmit={handleCreateCharacter} className="grid grid-cols-1 md:grid-cols-4 gap-gutter-sm">
            <input
              type="text"
              placeholder="Character Name (e.g. Ananya)"
              value={newCharName}
              onChange={(e) => setNewCharName(e.target.value)}
              className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant px-gutter-sm py-2 font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
            />
            <input
              type="text"
              placeholder="Role (e.g. Yoga Instructor)"
              value={newCharRole}
              onChange={(e) => setNewCharRole(e.target.value)}
              className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant px-gutter-sm py-2 font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
            />
            <select
              value={newCharLang}
              onChange={(e) => setNewCharLang(e.target.value)}
              className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant px-gutter-sm py-2 font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
            >
              <option>Hindi</option>
              <option>Marathi</option>
              <option>English</option>
            </select>
            <button
              type="submit"
              className="rounded bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-md py-2 px-gutter-md cursor-pointer"
            >
              Create &amp; Lock Character
            </button>
          </form>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
            {characters.map((char) => (
              <article
                key={char.id}
                className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex items-center justify-between gap-gutter-sm"
              >
                <div className="flex items-center gap-gutter-sm">
                  <div className="w-12 h-12 rounded-full overflow-hidden shrink-0">
                    <StudioImage src={char.avatar} alt={char.name} fallbackIcon="face" />
                  </div>
                  <div>
                    <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                      {char.name}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {char.details}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleCharacterLock(char.id)}
                  className={`px-gutter-sm py-1 rounded font-mono text-mono-sm cursor-pointer shrink-0 ${
                    char.locked
                      ? 'bg-success text-on-success'
                      : 'bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface'
                  }`}
                >
                  {char.locked ? 'LOCKED' : 'UNLOCKED'}
                </button>
              </article>
            ))}
          </div>
        </section>
      </main>
    );
  }

  if (route === 'voice-studio' || route === 'sound-studio') {
    return (
      <main className="p-gutter-md lg:p-gutter-lg max-w-[1360px] w-full mx-auto flex flex-col gap-gutter-lg pb-gutter-xl">
        <section className="rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            {route === 'voice-studio' ? 'AI Voice Studio' : 'Sound & Audio Mix Studio'}
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              {voices.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => {
                    setSelectedVoiceId(v.id);
                    setSpeechText(v.sampleLine);
                  }}
                  className={`text-left p-gutter-md rounded border flex items-center justify-between cursor-pointer ${
                    selectedVoiceId === v.id
                      ? 'bg-light-surface-container-high dark:bg-dark-surface-container-high border-light-primary dark:border-dark-primary'
                      : 'bg-light-surface-container-low dark:bg-dark-surface-container-low border-light-outline-variant dark:border-dark-outline-variant'
                  }`}
                >
                  <div>
                    <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                      {v.name}
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {v.details}
                    </p>
                  </div>
                  <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
                    {selectedVoiceId === v.id ? 'ACTIVE' : 'SELECT'}
                  </span>
                </button>
              ))}
            </div>

            <div className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <label className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                  Voice Narration Line
                </label>
                <textarea
                  rows={3}
                  value={speechText}
                  onChange={(e) => setSpeechText(e.target.value)}
                  className="rounded bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-sm font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
                />
              </div>
              <div className="grid grid-cols-2 gap-gutter-sm">
                <div className="flex flex-col gap-1">
                  <label className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                    Pace: {voiceSpeed.toFixed(2)}x
                  </label>
                  <input
                    type="range"
                    min="0.75"
                    max="1.25"
                    step="0.05"
                    value={voiceSpeed}
                    onChange={(e) => setVoiceSpeed(Number(e.target.value))}
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Ambient Track ({lufsTarget})
                  </label>
                  <select
                    value={ambientMix}
                    onChange={(e) => setAmbientMix(e.target.value)}
                    className="rounded bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant px-2 py-1.5 font-body text-body-sm text-light-on-surface dark:text-dark-on-surface"
                  >
                    <option>Bansuri Flute &amp; Morning Rain</option>
                    <option>Warm Tanpura Drone</option>
                    <option>Subtle Documentary Piano</option>
                  </select>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setDuckingEnabled((prev) => !prev)}
                  className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant cursor-pointer"
                >
                  Auto-Ducking: {duckingEnabled ? 'Enabled (-6 dB)' : 'Off'}
                </button>
                <div className="flex items-center gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() => setLufsTarget((prev) => (prev === '-14 LUFS' ? '-16 LUFS' : '-14 LUFS'))}
                    className="px-gutter-sm py-2 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high font-mono text-mono-sm cursor-pointer"
                  >
                    {lufsTarget}
                  </button>
                  <button
                    type="button"
                    onClick={handleSpeakTest}
                    className="px-gutter-md py-2 rounded bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-md cursor-pointer"
                  >
                    Play Voice Sample
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    );
  }

  if (route === 'projects' || route === 'media-library' || route === 'templates') {
    const filtered = projects.filter((p) =>
      p.title.toLowerCase().includes(projectSearch.trim().toLowerCase()),
    );

    return (
      <main className="p-gutter-md lg:p-gutter-lg max-w-[1360px] w-full mx-auto flex flex-col gap-gutter-lg pb-gutter-xl">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            {route === 'projects'
              ? 'My Projects'
              : route === 'media-library'
                ? 'Media Library'
                : 'Studio Templates'}
          </h2>
          <input
            type="search"
            placeholder="Filter projects…"
            value={projectSearch}
            onChange={(e) => setProjectSearch(e.target.value)}
            className="w-64 rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant px-gutter-sm py-2 font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-video">
                  <StudioImage src={project.thumbnail} alt={project.title} />
                  <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-dark-surface-container-lowest text-dark-on-surface font-mono text-mono-sm tabular-nums">
                    {project.duration}
                  </span>
                </div>
                <div className="p-gutter-md">
                  <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                    {project.title}
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {project.language} · {project.genre} · {project.aspectRatio}
                  </p>
                </div>
              </div>
              <footer className="px-gutter-md py-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => onNavigate('video-editor')}
                  className="font-label text-label-md text-light-primary dark:text-dark-primary hover:underline cursor-pointer"
                >
                  Open Editor
                </button>
                <button
                  type="button"
                  onClick={() => onExportProject(project)}
                  className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:underline cursor-pointer"
                >
                  Export
                </button>
              </footer>
            </article>
          ))}
        </div>
      </main>
    );
  }

  // Fallback for image-gen, brand-kit, settings
  return (
    <main className="p-gutter-md lg:p-gutter-lg max-w-[1360px] w-full mx-auto flex flex-col gap-gutter-lg pb-gutter-xl">
      <section className="rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
        <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
          {route === 'image-gen'
            ? 'AI Image Generator'
            : route === 'brand-kit'
              ? 'Studio Brand Kit'
              : 'Account & Studio Settings'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          <div className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Signed-In Account
            </span>
            <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
              {session.email}
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {session.isOwner
                ? 'Verified Owner Gate · Lifetime ₹0 Access'
                : `${session.planName} Plan · ${session.creditsRemaining} credits`}
            </p>
          </div>
          <div className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex items-center justify-between">
            <div>
              <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                Switch Account or Test Owner Gate
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Sign out to inspect Owner vs Standard account gate.
              </p>
            </div>
            <button
              type="button"
              onClick={onSignOut}
              className="px-gutter-md py-2 rounded bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-md cursor-pointer shrink-0"
            >
              Open Owner Gate
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
