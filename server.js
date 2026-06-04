const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

// 🧠 Health check
app.get('/', (req, res) => {
  res.send('Leaderboard PRO Server Online 🚀');
});

/* ========================= */
/* CREATE / UPDATE PLAYER */
/* ========================= */
app.post('/leaderboard', async (req, res) => {
  try {
    let { name, score } = req.body;

    if (!name) return res.sendStatus(400);

    name = name.trim();
    score = Number(score);

    if (isNaN(score)) return res.sendStatus(400);

    const player = await prisma.player.upsert({
      where: { name },
      update: { score },
      create: { name, score }
    });

    res.json(player);
  } catch (err) {
    console.error(err);
    res.sendStatus(500);
  }
});

/* ========================= */
/* GET LEADERBOARD */
/* ========================= */
app.get('/leaderboard', async (req, res) => {
  try {
   const players = await prisma.player.findMany({
  orderBy: { score: 'desc' },
  take: 10
});

    res.json(players);
  } catch (err) {
    console.error(err);
    res.sendStatus(500);
  }
});

/* ========================= */
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log('Leaderboard PRO running on port', PORT);
});
