const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON bodies if needed
app.use(express.json());

// Serve all static files (your HTML, CSS, client-side JS if separate) from the current directory
app.use(express.static(path.join(__dirname)));

// Optional: A backend endpoint if you want your server to talk to Ollama securely
// (e.g., to avoid browser CORS issues)
app.post('/api/chat', async (req, res) => {
    try {
        const ollamaResponse = await fetch('http://localhost:11434/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(req.body)
        });
        
        const data = await ollamaResponse.json();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to connect to local Ollama server' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running! Open your browser at: http://localhost:${PORT}`);
});
