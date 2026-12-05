import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured in environment secrets.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '2mb' }));

  app.post('/api/studio/generate-storyboard', async (req, res) => {
    try {
      const {
        prompt,
        engine = 'Sora Storyboard',
        durationSeconds = 50,
        cameraMotion = 'Slow Dolly In',
        voiceName = 'Kavya',
        language = 'English',
      } = req.body ?? {};

      if (!prompt || typeof prompt !== 'string' || !prompt.trim()) {
        res.status(400).json({ error: 'Please enter a video prompt.' });
        return;
      }

      const shotCount = durationSeconds <= 30 ? 3 : 5;
      const perShot = Math.max(5, Math.round(Number(durationSeconds) / shotCount));

      const ai = getGeminiClient();
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Break down the following video prompt into a crisp ${shotCount}-shot production storyboard (${perShot}s per shot) for ${engine} with ${cameraMotion} camera direction and ${voiceName} (${language}) narration.\n\nPrompt: ${prompt.trim()}`,
        config: {
          systemInstruction:
            'You are a senior video director inside CreateVerse AI. Produce realistic, concrete, non-gimmicky scene breakdowns with concise titles, short pose/beat subtitles, and natural spoken narration captions.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              projectTitle: { type: Type.STRING },
              shots: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    sceneNumber: { type: Type.INTEGER },
                    title: { type: Type.STRING },
                    subtitle: { type: Type.STRING },
                    caption: { type: Type.STRING },
                    cameraCue: { type: Type.STRING },
                  },
                  required: ['sceneNumber', 'title', 'subtitle', 'caption', 'cameraCue'],
                },
              },
            },
            required: ['projectTitle', 'shots'],
          },
        },
      });

      const raw = (response.text ?? '').trim();
      const parsed = JSON.parse(raw);
      res.json({ ...parsed, perShot });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Storyboard generation failed.';
      res.status(500).json({ error: message });
    }
  });

  app.post('/api/studio/remix-scene', async (req, res) => {
    try {
      const { sceneTitle, currentCaption, engine = 'Sora Storyboard', cameraMotion = 'Slow Dolly In' } =
        req.body ?? {};
      if (!sceneTitle || !currentCaption) {
        res.status(400).json({ error: 'Scene title and caption are required to remix.' });
        return;
      }

      const ai = getGeminiClient();
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Remix this single video scene for ${engine} using ${cameraMotion} camera motion. Keep the same core subject but elevate the visual framing, lighting, and narration phrasing.\n\nScene: ${sceneTitle}\nCurrent Caption: ${currentCaption}`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              subtitle: { type: Type.STRING },
              caption: { type: Type.STRING },
              cameraCue: { type: Type.STRING },
            },
            required: ['title', 'subtitle', 'caption', 'cameraCue'],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '').trim());
      res.json(parsed);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Scene remix failed.';
      res.status(500).json({ error: message });
    }
  });

  app.post('/api/studio/generate-script', async (req, res) => {
    try {
      const {
        topic,
        language = 'English',
        tone = 'Calm & Documentary',
        targetDuration = '50 seconds',
      } = req.body ?? {};

      if (!topic || typeof topic !== 'string' || !topic.trim()) {
        res.status(400).json({ error: 'Please provide a topic or URL to draft a script.' });
        return;
      }

      const ai = getGeminiClient();
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Write a production-ready ${targetDuration} video script in ${language} with a ${tone} tone for: ${topic.trim()}`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              language: { type: Type.STRING },
              scenes: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    sceneNumber: { type: Type.INTEGER },
                    heading: { type: Type.STRING },
                    narration: { type: Type.STRING },
                    visualCue: { type: Type.STRING },
                    sfx: { type: Type.STRING },
                  },
                  required: ['sceneNumber', 'heading', 'narration', 'visualCue', 'sfx'],
                },
              },
            },
            required: ['title', 'language', 'scenes'],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '').trim());
      res.json(parsed);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Script generation failed.';
      res.status(500).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CreateVerse AI server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
