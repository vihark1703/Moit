const { generateQuestionsFromFile } = require('../services/fileupload.service');

// Handles file upload and question generation
exports.handleFileUpload = async (req, res) => {
  try {
    if (!req.file) {
      console.error('No file uploaded. req.file is:', req.file);
      return res.status(400).json({ error: 'No file uploaded' });
    }
    // Debug: Log file info and buffer
    console.log('File upload received:', {
      originalname: req.file.originalname,
      mimetype: req.file.mimetype,
      size: req.file.size,
      bufferType: typeof req.file.buffer,
      bufferLength: req.file.buffer ? req.file.buffer.length : 0
    });
    if (req.file.buffer && req.file.buffer.length > 0) {
      // Print first 100 chars for .txt files
      if (req.file.originalname.endsWith('.txt')) {
        const textSample = req.file.buffer.toString('utf-8', 0, Math.min(100, req.file.buffer.length));
        console.log('TXT file buffer sample:', textSample);
      } else {
        // Print first 20 bytes for binary files
        console.log('File buffer (first 20 bytes):', req.file.buffer.slice(0, 20));
      }
    } else {
      console.warn('File buffer is empty!');
    }
    // Pass file buffer, original name, questionCount, and difficulty to service
    const questionCount = req.body.count ? parseInt(req.body.count) : 10;
    const difficulty = req.body.difficulty || 'mixed';
    const questions = await generateQuestionsFromFile(
      req.file.buffer,
      req.file.originalname,
      questionCount,
      difficulty
    );
    res.json({ questions });
  } catch (error) {
    console.error('Error in handleFileUpload:', error);
    res.status(500).json({ error: error.message || 'Failed to process file' });
  }
};
