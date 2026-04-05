import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

// 🔥 BU YERGA ElevenLabs API KEY qo‘yasan
const API_KEY = "PASTE_YOUR_API_KEY_HERE";

// 👉 bu voice ID (eng mashhur ovoz)
const VOICE_ID = "EXAVITQu4vr4xnSDxMaL";

app.post("/tts", async (req, res) => {
  const { text } = req.body;

  try {
    const response = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`,
      {
        method: "POST",
        headers: {
          "xi-api-key": API_KEY,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          text: text,
          model_id: "eleven_multilingual_v2",
          voice_settings: {
            stability: 0.4,
            similarity_boost: 0.9
          }
        })
      }
    );

    const audioBuffer = await response.arrayBuffer();

    res.set({
      "Content-Type": "audio/mpeg"
    });

    res.send(Buffer.from(audioBuffer));
  } catch (err) {
    console.log(err);
    res.status(500).send("Xatolik chiqdi");
  }
});

app.listen(3000, () => console.log("🚀 Server: http://localhost:3000"));