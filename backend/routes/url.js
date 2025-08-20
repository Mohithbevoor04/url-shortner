const express = require('express');
const shortid = require('shortid');
const db = require('../database');

const router = express.Router();

// POST /api/shorten → Create short URL
router.post('/api/shorten', (req, res) => {
    const { longUrl } = req.body;
    if (!longUrl) return res.status(400).json({ error: "URL required" });

    const shortCode = shortid.generate();

    const insert = 'INSERT INTO urls (longUrl, shortCode) VALUES (?, ?)';
    db.run(insert, [longUrl, shortCode], function(err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ shortUrl: `http://localhost:5000/${shortCode}` });
    });
});

// GET /:shortCode → Redirect
router.get('/:shortCode', (req, res) => {
    const shortCode = req.params.shortCode;
    const query = 'SELECT longUrl FROM urls WHERE shortCode = ?';

    db.get(query, [shortCode], (err, row) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (row) {
            res.redirect(row.longUrl);
        } else {
            res.status(404).json({ error: "URL not found" });
        }
    });
});

module.exports = router;
