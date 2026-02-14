const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

app.use(bodyParser.json());
app.use(express.static("public"));

let player = {
    health: 100,
    inventory: []
};

app.post("/choice", (req, res) => {
    const choice = req.body.choice;
    let message = "";

    if (choice === "search") {
        player.inventory.push("Knife");
        message = "You found a Knife 🔪";
    }

    else if (choice === "fight") {
        if (player.inventory.includes("Knife")) {
            message = "You defeated the zombie! 🧟‍♂️";
        } else {
            player.health -= 30;
            message = "You fought bare-handed! Lost 30 health!";
        }
    }

    else if (choice === "run") {
        player.health -= 10;
        message = "You escaped but lost 10 health!";
    }

    if (player.health <= 0) {
        message = "💀 You died! Game Over.";
        player.health = 100;
        player.inventory = [];
    }

    res.json({
        message: message,
        health: player.health,
        inventory: player.inventory
    });
});

app.listen(PORT, () => {
    console.log("Server running at http://localhost:3000");
});
