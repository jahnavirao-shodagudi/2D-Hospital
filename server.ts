import express from 'express';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Initialize Gemini SDK if API key is present
const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

app.post('/api/triage', async (req, res) => {
  try {
    const { symptoms, age, medicalHistory } = req.body;
    if (!symptoms) {
      return res.status(400).json({ error: 'Symptoms are required' });
    }

    if (!ai) {
      return res.json({
        triageLevel: 'Routine / Non-Urgent',
        recommendedDepartment: 'General Medicine',
        analysis: 'Based on your reported symptoms, we recommend scheduling a routine consultation with a general practitioner for comprehensive evaluation.',
        urgencyScore: 3,
        precautions: ['Stay hydrated', 'Monitor symptoms', 'Get adequate rest'],
        recommendedDoctor: 'Dr. Sarah Jenkins, M.D.'
      });
    }

    const prompt = `You are an expert AI clinical triage assistant for Apex Care Hospital. A patient reports the following:
- Symptoms: ${symptoms}
- Age: ${age || 'Not specified'}
- Medical History: ${medicalHistory || 'None reported'}

Provide a structured medical triage assessment in JSON format with the following keys:
- "triageLevel": string (e.g., "Emergency / Immediate", "Urgent - Same Day", "Routine / Non-Urgent")
- "recommendedDepartment": string (e.g., "Cardiology", "Neurology", "Emergency & Trauma", "Orthopedics", "Pediatrics", "General Medicine")
- "analysis": string (detailed clinical explanation and possible causes)
- "urgencyScore": number (1 to 10 where 10 is critical life-threatening emergency)
- "precautions": array of strings (immediate home care or safety precautions)
- "recommendedDoctor": string (a realistic doctor specialist name from Apex Care)

Return ONLY valid JSON without markdown formatting code blocks.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    const text = response.text || '{}';
    const cleanedJson = text.replace(/```json/g, '').replace(/```/g, '').trim();
    const result = JSON.parse(cleanedJson);
    res.json(result);
  } catch (error: any) {
    console.error('Triage API Error:', error);
    res.status(500).json({
      error: 'Failed to process triage request',
      details: error.message
    });
  }
});

async function startServer() {
  const vite = await createViteServer({
    server: { middlewareMode: true, hmr: process.env.DISABLE_HMR !== 'true' },
    appType: 'spa',
  });

  app.use(vite.middlewares);

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
