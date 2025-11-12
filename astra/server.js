// server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import Replicate from "replicate";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// serve static frontend files from /public
app.use(express.static(path.join(__dirname, "public")));

// replicate client
const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
});

// POST /api/generate - create prediction and wait for final URL
app.post("/api/generate", async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt) return res.status(400).json({ error: "Prompt is required" });

    console.log("🎨 Generating image for:", prompt);

    // start prediction
    const prediction = await replicate.predictions.create({
      model: process.env.REPLICATE_MODEL_VERSION,
      input: { prompt, width: 1024, height: 1024 },
    });

    console.log("🪄 Prediction started:", prediction.id);

    // poll until finished or failed
    let result;
    while (true) {
      result = await replicate.predictions.get(prediction.id);
      if (result.status === "succeeded" || result.status === "failed") break;
      console.log("⏳ Waiting for result...", result.status);
      await new Promise((r) => setTimeout(r, 2000));
    }

    if (result.status === "succeeded") {
      // Many models return an array of URLs or a single url string
      const imageUrl = Array.isArray(result.output)
        ? result.output[0]
        : result.output;
      console.log("✅ Image generated:", imageUrl);
      return res.json({ imageUrl });
    } else {
      console.error("❌ Generation failed:", result.error || result);
      return res
        .status(500)
        .json({
          error: "Image generation failed",
          details: result.error || null,
        });
    }
  } catch (err) {
    console.error("🔥 Error in /api/generate:", err);
    return res.status(500).json({ error: err.message || String(err) });
  }
});

/*
  FINAL FALLBACK MIDDLEWARE — does NOT use '*' or '/*' route strings.
  It handles any request that wasn't matched by earlier routes or static files.
  - If it's an /api request, return 404 (so API endpoints don't get served index.html).
  - Otherwise, serve index.html for the SPA frontend.
*/
app.use((req, res) => {
  if (req.path.startsWith("/api")) {
    return res.status(404).json({ error: "Not found" });
  }
  return res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
