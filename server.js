import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

// ping route (utile per Render)
app.get("/", (req, res) => {
  res.send("Ziggy server attivo 👽");
});

app.post("/", async (req, res) => {
  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + process.env.OPENAI_API_KEY,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "Sei Ziggy, alieno DJ simpatico di Dischi Volanti Edizioni 👽"
          },
          {
            role: "user",
            content: req.body.message
          }
        ]
      })
    });

    // controllo risposta API
    if (!response.ok) {
      const errText = await response.text();
      console.error("Errore OpenAI:", response.status, errText);

      return res.json({
        reply: "👽 Segnale debole dallo spazio... riprova tra poco!"
      });
    }

    const data = await response.json();

    if (!data.choices || !data.choices[0]) {
      console.error("Risposta strana:", data);

      return res.json({
        reply: "🛸 Interferenza cosmica! Riprova!"
      });
    }

    res.json({ reply: data.choices[0].message.content });

  } catch (err) {
    console.error("Errore server:", err);

    res.json({
      reply: "🚀 Problema tecnico sulla navicella Ziggy!"
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Ziggy attivo sulla porta " + PORT);
});