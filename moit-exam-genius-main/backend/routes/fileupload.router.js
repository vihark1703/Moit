const express = require('express');
const router = express.Router();
const multer = require('multer');
const { handleFileUpload } = require('../controllers/fileupload.controller');

const upload = multer({ storage: multer.memoryStorage() });

// POST /api/upload-file
router.post('/', upload.single('file'), handleFileUpload);

module.exports = router;
