const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Galaxy Omega Server Online 🚀');
});

// 🧠 leaderboard en memoria (NO historial)
let players = [];

/* ========================= */
/* SUBIR / ACTUALIZAR */
/* ========================= */
app.post('/leaderboard', (req, res) => {

    let { name, score } = req.body;

    if (!name) return res.sendStatus(400);

    name = name.trim();

    const existing = players.find(p => p.name === name);

    if (existing) {
        // 🔥 SOLO ACTUALIZA (sin duplicar, sin historial)
        existing.score = score;
    } else {
        players.push({ name, score });
    }

    res.json({ ok: true });
});

/* ========================= */
/* OBTENER LEADERBOARD */
/* ========================= */
app.get('/leaderboard', (req, res) => {

    const sorted = [...players]
        .sort((a, b) => b.score - a.score);

    res.json(sorted);
});

/* ========================= */
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Leaderboard running on port", PORT);
});
