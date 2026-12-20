const express = require("express");

const app = express();

const PORT = 3000;

app.get("/", (req, res) => {
    res.send("ARVEX AI Assistant is running!");
});

app.listen(PORT, () => {
    console.log(`ARVEX server is running on http://localhost:${PORT}`);
});