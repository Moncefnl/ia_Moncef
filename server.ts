import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Initialize Gemini SDK with User-Agent as required by skill guidelines
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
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

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    hasApiKey: Boolean(process.env.GEMINI_API_KEY),
    timestamp: new Date().toISOString(),
  });
});

// API: Generate full website/deck structure from prompt
app.post('/api/gemini/generate-site', async (req, res) => {
  try {
    const { prompt, type = 'webpage', numCards = 6, language = 'auto', tone = 'professional' } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    const ai = getGeminiClient();
    if (!ai) {
      return res.status(503).json({
        error: 'GEMINI_API_KEY is not configured. Using local smart builder.',
        fallback: true,
      });
    }

    const systemInstruction = `You are an elite web architect and presentation designer inspired by Gamma.app.
Generate a structured JSON object representing a modern, high-converting, visually rich website or presentation deck.
The user wants to generate: "${type}" with approximately ${numCards} sections/cards.
Tone: ${tone}.
Language preference: ${language === 'ar' ? 'Arabic' : language === 'en' ? 'English' : 'Detect language from prompt (if Arabic prompt use Arabic, if English prompt use English)'}.

You MUST return ONLY valid JSON matching this exact structure:
{
  "title": "Main Project Title",
  "tagline": "A compelling, catchy subtitle or hook",
  "type": "${type}",
  "themeId": "midnight",
  "direction": "ltr" or "rtl",
  "cards": [
    {
      "id": "card-1",
      "type": "hero",
      "badge": "Short badge tag (e.g., 'New Release 2026' or 'منصة رائدة')",
      "title": "Punchy Hero Title",
      "subtitle": "Clear, engaging value proposition paragraph",
      "ctaText": "Get Started Now",
      "secondaryCtaText": "Learn More",
      "imageUrl": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&auto=format&fit=crop&q=80",
      "imageAlt": "Hero preview image",
      "features": ["Key benefit 1", "Key benefit 2", "Key benefit 3"]
    },
    {
      "id": "card-2",
      "type": "features",
      "badge": "Core Capabilities",
      "title": "Why Choose Our Solution",
      "subtitle": "Engineered for speed, flexibility, and elegance",
      "items": [
        {
          "icon": "Zap",
          "title": "Feature 1 Title",
          "description": "Engaging description explaining real user value."
        },
        {
          "icon": "Shield",
          "title": "Feature 2 Title",
          "description": "Engaging description explaining real user value."
        },
        {
          "icon": "Sparkles",
          "title": "Feature 3 Title",
          "description": "Engaging description explaining real user value."
        }
      ]
    },
    {
      "id": "card-3",
      "type": "stats",
      "badge": "Proven Impact",
      "title": "Numbers That Speak For Themselves",
      "subtitle": "Trusted worldwide across thousands of teams",
      "stats": [
        { "value": "99.9%", "label": "Uptime Reliability", "description": "Continuous performance" },
        { "value": "10x", "label": "Faster Workflow", "description": "Accelerated output" },
        { "value": "50K+", "label": "Active Users", "description": "Across 40+ countries" }
      ]
    },
    {
      "id": "card-4",
      "type": "pricing",
      "badge": "Simple Pricing",
      "title": "Choose the Perfect Plan",
      "subtitle": "Transparent pricing without hidden fees",
      "plans": [
        {
          "name": "Starter",
          "price": "$19",
          "period": "/mo",
          "description": "Ideal for individuals and small projects",
          "features": ["Up to 5 websites", "Standard export", "Community support"],
          "highlighted": false,
          "buttonText": "Start Free"
        },
        {
          "name": "Pro",
          "price": "$49",
          "period": "/mo",
          "description": "For growing businesses & creators",
          "features": ["Unlimited websites", "Full ZIP export & source code", "Custom domains", "Priority AI generation"],
          "highlighted": true,
          "buttonText": "Upgrade to Pro"
        }
      ]
    },
    {
      "id": "card-5",
      "type": "testimonials",
      "badge": "Client Feedback",
      "title": "Loved by Modern Creators",
      "subtitle": "Hear directly from our global community",
      "testimonials": [
        {
          "quote": "This tool revolutionized how we deliver interactive web experiences in record time.",
          "author": "Sarah Jenkins",
          "role": "Product Lead",
          "avatar": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80"
        },
        {
          "quote": "The ability to download full production HTML & ZIP files immediately is game-changing.",
          "author": "Ahmed Al-Mansoor",
          "role": "Tech Entrepreneur",
          "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
        }
      ]
    },
    {
      "id": "card-6",
      "type": "faq",
      "badge": "Got Questions?",
      "title": "Frequently Asked Questions",
      "subtitle": "Everything you need to know about getting started",
      "faqs": [
        { "question": "Can I download and host the files on my own server?", "answer": "Yes! You can download a complete ZIP archive with HTML, CSS, and JS ready for Netlify, Vercel, or any web hosting." },
        { "question": "Are the exported websites responsive on mobile?", "answer": "Absolutely. Every card and block is engineered with modern responsive layout rules." },
        { "question": "Can I edit the content before exporting?", "answer": "Yes, you can visually edit any text, change images, reorder blocks, and switch themes live." }
      ]
    },
    {
      "id": "card-7",
      "type": "cta",
      "badge": "Get Started",
      "title": "Ready to Transform Your Web Presence?",
      "subtitle": "Create, customize, and download your production website today.",
      "ctaText": "Launch Project Now",
      "secondaryCtaText": "View Documentation"
    }
  ]
}

Available card types: 'hero', 'features', 'stats', 'columns', 'gallery', 'pricing', 'testimonials', 'faq', 'cta', 'timeline', 'contact'.
Make the text authentic, professional, and detailed. Do NOT include markdown code fences like \`\`\`json in the raw text if possible, return clean valid JSON.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: `Create a comprehensive, visually rich ${type} for: "${prompt}". Provide high quality copy, realistic stats, engaging features, and clear CTAs.`,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        temperature: 0.7,
      },
    });

    const text = response.text || '{}';
    const parsed = JSON.parse(text);
    return res.json(parsed);
  } catch (error: any) {
    console.error('Error in /api/gemini/generate-site:', error);
    return res.status(500).json({
      error: error.message || 'Failed to generate website with AI',
    });
  }
});

// API: Edit / refine an existing card block with AI
app.post('/api/gemini/edit-card', async (req, res) => {
  try {
    const { card, instruction, language = 'auto' } = req.body;

    if (!card || !instruction) {
      return res.status(400).json({ error: 'Card data and instruction are required' });
    }

    const ai = getGeminiClient();
    if (!ai) {
      return res.status(503).json({
        error: 'GEMINI_API_KEY is not configured.',
      });
    }

    const promptText = `You are an AI editor for Gamma-style cards.
Here is the current card JSON:
${JSON.stringify(card, null, 2)}

User instruction: "${instruction}"
Language: ${language}

Apply the requested modification (e.g. translate to Arabic/English, expand detail, make more persuasive, simplify, add new feature items, or adjust title/subtitle).
Preserve the id "${card.id}" and type "${card.type}".
Return ONLY the modified valid JSON object for this card.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: promptText,
      config: {
        responseMimeType: 'application/json',
        temperature: 0.6,
      },
    });

    const text = response.text || '{}';
    const parsed = JSON.parse(text);
    return res.json(parsed);
  } catch (error: any) {
    console.error('Error in /api/gemini/edit-card:', error);
    return res.status(500).json({
      error: error.message || 'Failed to edit card with AI',
    });
  }
});

// Start server with Vite middleware
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Gamma AI Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
