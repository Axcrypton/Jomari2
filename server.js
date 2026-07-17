const express = require("express");
const path = require("path");
const Brain = require("./src/Brain");

const app = express();
const brain = new Brain();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));    

app.post("/chat", (req, res) => {
    const { message } = req.body;

    const reply = brain.process(message);

    res.json({
        reply: reply
    });
});

app.listen(3000, () => {
    console.log("Jomari2 is running on http://localhost:3000");
});