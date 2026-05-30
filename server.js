const express = require('express');
const app = express();

app.use(express.json());

// 🧠 memoria del leaderboard
let players = [];

/* ========================= */
/* SUBIR / ACTUALIZAR SCORE */
/* ========================= */
app.post('/leaderboard', (req, res) => {
    const { name, score } = req.body;

    if (!name) return res.sendStatus(400);

    const existing = players.find(p => p.name === name);

    if (existing) {
        // 🔥 ACTUALIZA SOLO SI ES MEJOR
        if (score > existing.score) {
            existing.score = score;
        }
    } else {
        players.push({
            name,
            score
        });
    }

    res.sendStatus(200);
});

/* ========================= */
/* OBTENER LEADERBOARD */
/* ========================= */
app.get('/leaderboard', (req, res) => {

    // 🔥 ordenar ranking
    const sorted = [...players].sort((a, b) => b.score - a.score);

    res.json(sorted);
});

/* ========================= */
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log('Leaderboard running on port', PORT);
});
