const express = require('express');
const router  = express.Router();
const Groq    = require('groq-sdk');

const PROMPT = `You are an expert botanist and plant health specialist.
Analyze the plant in this image carefully and respond ONLY with a valid JSON object
(no markdown, no code fences) with exactly these keys:

{
  "plantName": "Common name of the plant",
  "scientificName": "Scientific/Latin name",
  "confidence": "High | Medium | Low",
  "healthStatus": "Healthy | Stressed | Diseased | Critical",
  "healthScore": 85,
  "healthDetails": "Brief description of current health (1-2 sentences)",
  "issues": ["list of observed problems, empty array if none"],
  "waterNeeds": {
    "frequency": "e.g. Every 2-3 days",
    "amount": "e.g. Water deeply until soil is moist to 5 cm",
    "tip": "One practical watering tip"
  },
  "soilNeeds": {
    "type": "e.g. Well-draining loamy soil",
    "pH": "e.g. 6.0–7.0",
    "nutrients": "e.g. Moderate nitrogen, high phosphorus"
  },
  "lightNeeds": "e.g. Bright indirect light, 4-6 hours of sun",
  "temperature": "e.g. 18–28°C",
  "humidity": "e.g. 50–70%",
  "careTips": [
    "Tip 1",
    "Tip 2",
    "Tip 3",
    "Tip 4"
  ],
  "funFact": "One interesting fact about this plant"
}

If you cannot identify any plant in the image, return:
{
  "error": "No plant detected in the image. Please upload a clear photo of a plant."
}`;

router.post('/', async (req, res) => {
  try {
    const { imageBase64, mimeType = 'image/jpeg' } = req.body;

    if (!imageBase64) {
      return res.status(400).json({ success: false, message: 'Image data is required.' });
    }

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return res.status(503).json({
        success: false,
        message: 'Groq API key not configured. Add GROQ_API_KEY to your backend .env file.',
      });
    }

    const groq = new Groq({ apiKey });

    const response = await groq.chat.completions.create({
      model: 'meta-llama/llama-4-scout-17b-16e-instruct',
      messages: [
        {
          role: 'user',
          content: [
            { type: 'text', text: PROMPT },
            {
              type: 'image_url',
              image_url: { url: `data:${mimeType};base64,${imageBase64}` },
            },
          ],
        },
      ],
      max_tokens: 1024,
      temperature: 0.2,
      response_format: { type: 'json_object' },
    });

    const raw = response.choices[0]?.message?.content?.trim() || '';

    // Strip markdown code fences if model adds them
    const cleaned = raw
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/```\s*$/i, '')
      .trim();

    let parsed;
    try {
      parsed = JSON.parse(cleaned);
    } catch {
      // Try extracting first {...} block
      const match = cleaned.match(/\{[\s\S]*\}/);
      if (match) {
        parsed = JSON.parse(match[0]);
      } else {
        throw new Error('Could not parse AI response as JSON');
      }
    }

    if (parsed.error) {
      return res.status(422).json({ success: false, message: parsed.error });
    }

    return res.json({ success: true, data: parsed });

  } catch (err) {
    console.error('Plant scan error:', err.message);
    return res.status(500).json({
      success: false,
      message: err.message || 'Plant analysis failed. Please try again.',
    });
  }
});

module.exports = router;
