import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Gemini API client setup
  const getGeminiAI = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return null;
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  };

  // API Endpoint for AI Chat Assistant (Rubu Concierge)
  app.post('/api/chat', async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: 'Message is required' });
      }

      const ai = getGeminiAI();
      
      const systemPrompt = `You are "Rubu Concierge", an expert AI assistant for Rubu Cleaning, the premier luxury residential and commercial cleaning service. 
Company Key Information:
- Phone: (800) 782-8253 / (800) RUBU-CLEAN
- Email: concierge@rubucleaning.com
- Services offered:
  1. Residential Deep Cleaning (Deep clean of kitchen, bathrooms, bedrooms, living spaces, inside oven & fridge option)
  2. Commercial & Corporate Office Sanitization (Scheduled office cleaning, desk sanitization, carpet steam, trash disposal)
  3. Move-In / Move-Out Sparkle (Deposit back guarantee, wall spot cleaning, inside cabinets, full deep clean)
  4. Luxury Airbnb & Vacation Rental Turnover (Rapid 2-hour laundry, linen refresh, restocking amenities, inspection photos)
  5. Post-Construction Dust & Debris Clean (HEPA filtration vacuuming, fine dust removal, surface polishing)
  6. Eco-Green Gentle Clean (100% organic, non-toxic, pet-safe & child-safe products, zero harsh chemicals)
- Pricing: Transparent interactive instant calculator on website. Studio/1BR from $120, 2BR from $180, 3-4BR from $250+. Discounts for recurring: Weekly 20% OFF, Bi-weekly 15% OFF, Monthly 10% OFF.
- Guarantee: 100% Satisfaction Guarantee — if not 100% happy, we re-clean within 24 hours free of charge.
- Security: Insured up to $5M, Bonded, Background-checked staff with live GPS tracking & photo reports.

Tone: Ultra-polite, professional, warm, luxury service concierge tone.
Keep answers concise, helpful, clear, and encouraging the user to request a free instant quote or use the online booking calendar.`;

      if (ai) {
        try {
          const contents = [
            { role: 'user', parts: [{ text: `System context: ${systemPrompt}` }] },
            ...(history || []).map((h: { sender: string; text: string }) => ({
              role: h.sender === 'user' ? 'user' : 'model',
              parts: [{ text: h.text }],
            })),
            { role: 'user', parts: [{ text: message }] },
          ];

          const response = await ai.models.generateContent({
            model: 'gemini-3.6-flash',
            contents,
          });

          const replyText = response.text || "I'm delighted to assist you with Rubu Cleaning services. How can I help schedule your clean today?";
          return res.json({ reply: replyText });
        } catch (geminiError: any) {
          console.error('Gemini API execution error:', geminiError);
          // Fallback response if API key fails or throttles
        }
      }

      // Intelligent Fallback Concierge if API key is not configured or fails
      const lower = message.toLowerCase();
      let fallbackReply = "Thank you for reaching out to Rubu Cleaning! We offer luxury residential deep cleaning, commercial sanitization, move-in/move-out turnover, and eco-friendly cleans with a 100% satisfaction guarantee. You can calculate your instant estimate using our online tool or call us at (800) RUBU-CLEAN!";

      if (lower.includes('price') || lower.includes('cost') || lower.includes('quote') || lower.includes('estimate')) {
        fallbackReply = "Our pricing starts at $120 for 1-bedroom homes and $180 for 2-bedroom homes. We also offer up to 20% OFF for weekly recurring service! Try our Instant Quote Calculator on this page for a exact customized quote.";
      } else if (lower.includes('move') || lower.includes('deposit')) {
        fallbackReply = "Our Move-In / Move-Out Sparkle service includes deep cabinet cleaning, baseboards, appliance interiors, and wall spot cleaning with a 100% Security Deposit Back Guarantee!";
      } else if (lower.includes('eco') || lower.includes('pet') || lower.includes('safe') || lower.includes('green')) {
        fallbackReply = "All Rubu Eco-Green cleans use 100% non-toxic, plant-derived, biodegradable products that are completely safe for children, pets, and sensitive allergies.";
      } else if (lower.includes('book') || lower.includes('schedule') || lower.includes('time')) {
        fallbackReply = "You can book directly using our 3-step Online Booking Calendar below! Select your preferred date, time slot, and customized cleaning checklist.";
      }

      return res.json({ reply: fallbackReply });
    } catch (err: any) {
      console.error('Chat endpoint error:', err);
      res.status(500).json({ error: 'Failed to generate response' });
    }
  });

  // API Endpoint for Instant Quote Calculation & Booking submission
  app.post('/api/quote', (req, res) => {
    const { service, squareFeet, bedrooms, bathrooms, frequency, addOns, contact } = req.body;
    // Calculate estimated total
    let basePrice = 120;
    if (service === 'Deep Clean') basePrice = 160;
    if (service === 'Move Clean') basePrice = 200;
    if (service === 'Commercial') basePrice = 250;

    const roomTotal = (bedrooms || 1) * 25 + (bathrooms || 1) * 20;
    const sqftTotal = Math.floor((squareFeet || 1000) / 200) * 15;
    const addOnTotal = (addOns || []).length * 30;
    
    let subtotal = basePrice + roomTotal + sqftTotal + addOnTotal;
    let discount = 0;

    if (frequency === 'Weekly') discount = 0.20;
    else if (frequency === 'Bi-weekly') discount = 0.15;
    else if (frequency === 'Monthly') discount = 0.10;

    const finalEstimate = Math.round(subtotal * (1 - discount));

    res.json({
      success: true,
      quoteId: `RUBU-${Math.floor(100000 + Math.random() * 900000)}`,
      estimatedTotal: finalEstimate,
      weeklyDiscount: Math.round(subtotal * 0.20),
      message: `Quote calculated successfully for ${contact?.name || 'Valued Customer'}. We have saved your preference!`,
    });
  });

  // Vite middleware for development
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
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
