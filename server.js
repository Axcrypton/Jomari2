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

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Jomari2 is running on port ${PORT}`);
});