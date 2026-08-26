const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send(`
        <html>
            <head>
                <title>Simple Web App</title>
            </head>
            <body>
                <h1>Hello from my Web App!</h1>
                <p>This app is built with Node.js and Express.</p>
                <p>Dockerized and ready for deployment.</p>
            </body>
        </html>
    `);
});

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "OK"
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
