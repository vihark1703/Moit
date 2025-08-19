const express = require('express');
const router = express.Router();
const youtubeController = require('../controllers/youtube.controller');

// GET /api/youtube/health - Health check endpoint
router.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    message: 'YouTube API is working!', 
    timestamp: new Date().toISOString() 
  });
});

// POST /api/youtube/questions - Generate questions from YouTube video
router.post('/questions', youtubeController.generateQuestions);

// POST /api/youtube/flashcards - Generate flashcards from YouTube video
router.post('/flashcards', youtubeController.generateFlashcards);

// POST /api/youtube/validate - Validate YouTube URL and get video info
router.post('/validate', youtubeController.getVideoInfo);

// POST /api/youtube/transcript - Get video transcript only
router.post('/transcript', youtubeController.getTranscript);

module.exports = router;
