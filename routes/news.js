const express = require('express');
const router = express.Router();
const { dbHelpers } = require('../db');

// Get all news or filter by category
router.get('/', (req, res) => {
    try {
        const { category } = req.query;
        let news;

        if (category && category !== 'all') {
            news = dbHelpers.getNewsByCategory(category);
        } else {
            news = dbHelpers.getAllNews();
        }

        res.json(news);
    } catch (error) {
        console.error('Get news error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Create news (admin/teacher only)
router.post('/', (req, res) => {
    if (!req.session.userId) {
        return res.status(401).json({ error: 'Unauthorized' });
    }

    try {
        const { title, category, content, image_url } = req.body;

        // Validation
        if (!title || !category || !content) {
            return res.status(400).json({ error: 'Title, category and content are required' });
        }

        const result = dbHelpers.insertNews(title, category, content, image_url || null, req.session.userId);

        res.json({ success: true, id: result.lastInsertRowid });
    } catch (error) {
        console.error('Create news error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Delete news
router.delete('/:id', (req, res) => {
    if (!req.session.userId) {
        return res.status(401).json({ error: 'Unauthorized' });
    }

    try {
        // TODO: Check if user is admin or author
        // For now, assuming only authorized users can call this API
        dbHelpers.deleteNews(req.params.id);
        res.json({ success: true });
    } catch (error) {
        console.error('Delete news error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
