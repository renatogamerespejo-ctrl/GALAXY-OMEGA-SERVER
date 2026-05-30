const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let leaderboard = [];

/* =========================
   GET TOP 100
========================= */

app.get("/leaderboard", (req, res) => {

    const top = leaderboard
        .sort((a,b)=>b.score-a.score)
        .slice(0,100);

    res.json(top);

});

/* =========================
   POST SCORE
========================= */

app.post("/leaderboard", (req, res) => {

    const { name, score } = req.body;

    if(!name || score === undefined){

        return res.status(400).json({
            error:"Missing name or score"
        });

    }

    leaderboard.push({
        name,
        score,
        date:Date.now()
    });

    leaderboard = leaderboard
        .sort((a,b)=>b.score-a.score)
        .slice(0,100);

    res.json({
        success:true
    });

});

/* =========================
   SERVER
========================= */

const PORT = process.env.PORT || 3000;

app.listen(PORT, ()=>{

    console.log(
        "GALAXY OMEGA SERVER ONLINE"
    );

});
