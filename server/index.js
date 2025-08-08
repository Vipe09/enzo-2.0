const express = require('express');
const cors = require('cors');
const { askAI } = require('./ai');
const { addToMemory, getMemory } = require('./memory');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/memoria", (req, res) => {
  res.json({ messaggio: "Collegamento OK!" });
});



app.post("/api/message", async (req, res) => {
  const { message } = req.body;
  if (!message) return res.status(400).json({ error: "Messaggio mancante" });

  addToMemory("user", message);

  try {
    const reply = await askAI(message, getMemory());
    addToMemory("assistant", reply);
    res.json({ reply });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Errore durante la risposta AI" });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🧠 Enzo backend avviato su http://localhost:${PORT}`);
});