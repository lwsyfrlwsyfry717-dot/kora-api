const express = require("express");
const app = express();
app.use(express.json());

const BOT_TOKEN = process.env.BOT_TOKEN;
const CHAT_ID = process.env.CHAT_ID || "@Kora_7_9";
const BOT_USERNAME = process.env.BOT_USERNAME || "O_yi_op_bot";

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

app.get("/", (req, res) => res.send("OK"));

app.post("/api/challenge", async (req, res) => {
  try {
    const { playerName, stake, roomCode } = req.body || {};
    if (!BOT_TOKEN) return res.status(500).json({ ok: false, error: "NO_TOKEN" });
    if (!roomCode || !stake) return res.status(400).json({ ok: false, error: "BAD_DATA" });

    const url = `https://t.me/${BOT_USERNAME}?startapp=join_${String(roomCode).toUpperCase()}_${Number(stake)}`;
    const text = `⚔️ تحدٍ جديد في كورة فليك!\n👤 اللاعب: ${playerName || "لاعب"}\n💰 الرهان: ${stake} نقطة\n🏠 الغرفة: ${roomCode}`;

    const r = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text,
        reply_markup: { inline_keyboard: [[{ text: "⚡ قبول التحدي", url }]] }
      })
    });
    const j = await r.json();
    res.json({ ok: j.ok, error: j.description });
  } catch (e) {
    res.status(500).json({ ok: false, error: e.message });
  }
});

app.listen(process.env.PORT || 3000, () => console.log("Server running"));
