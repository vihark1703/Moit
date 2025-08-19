const axios = require('axios');
const { GoogleGenerativeAI } = require('@google/generative-ai');

// Initialize Gemini AI with environment variable
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || 'AIzaSyC9-buv_zPqirinK0_m96GfGTZwzrGVQbo';
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

// Supadata API configuration
const SUPADATA_API_KEY = process.env.SUPADATA_API_KEY || 'sd_2c594ed747a5b2feff13a942434ff35b';
const SUPADATA_API_ENDPOINT = 'https://api.supadata.ai/v1/transcript';

/**
 * Extract video ID from YouTube URL
 */
const extractVideoId = (url) => {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
    /youtube\.com\/v\/([^&\n?#]+)/,
    /youtube\.com\/user\/[^\/]+#\/c\/[^\/]+\/([^&\n?#]+)/,
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) {
      return match[1];
    }
  }

  return null;
};

/**
 * Get YouTube video transcript using Supadata API
 */
const getYouTubeTranscript = async (videoUrl) => {
  try {
    const videoId = extractVideoId(videoUrl);
    if (!videoId) {
      throw new Error('Invalid YouTube URL');
    }

    console.log(`Attempting to fetch transcript for video: ${videoUrl} using Supadata API`);
    
    // Use Supadata API to fetch YouTube transcript
    const response = await axios.get(SUPADATA_API_ENDPOINT, {
      params: { url: videoUrl },
      headers: { 'x-api-key': SUPADATA_API_KEY },
      timeout: 30000 // 30 second timeout
    });

    if (!response.data) {
      throw new Error('No data returned from Supadata API');
    }

    // Check if the API returned an error
    if (response.data.error) {
      throw new Error(`Supadata API error: ${response.data.error}`);
    }

    // Extract transcript content
    let transcriptContent = response.data.content || response.data.transcript || response.data.text;
    
    if (!transcriptContent) {
      throw new Error('No transcript content found in API response');
    }

    // Handle different data formats from Supadata API
    let fullTranscript;
    if (Array.isArray(transcriptContent)) {
      // If it's an array of transcript segments
      fullTranscript = transcriptContent
        .map(segment => {
          // Handle different possible structures
          if (typeof segment === 'string') return segment;
          if (segment.text) return segment.text;
          if (segment.content) return segment.content;
          return String(segment);
        })
        .join(' ');
    } else if (typeof transcriptContent === 'object') {
      // If it's an object, try to extract text
      fullTranscript = transcriptContent.text || transcriptContent.content || String(transcriptContent);
    } else {
      // If it's already a string
      fullTranscript = String(transcriptContent);
    }

    // Clean up the transcript
    fullTranscript = fullTranscript
      .replace(/\[.*?\]/g, '') // Remove any bracketed content
      .replace(/\s+/g, ' ') // Normalize whitespace
      .trim();

    if (!fullTranscript) {
      throw new Error('No transcript content found for this video');
    }

    console.log(`Successfully fetched transcript via Supadata API (${fullTranscript.length} characters)`);
    return fullTranscript;
  } catch (error) {
    console.error('Error fetching YouTube transcript via Supadata API:', error);
    
    // Handle axios errors
    if (error.response) {
      const status = error.response.status;
      const statusText = error.response.statusText;
      
      if (status === 401) {
        throw new Error('Invalid Supadata API key. Please check your API key configuration.');
      } else if (status === 404) {
        throw new Error('This video does not have captions/subtitles available. Please try a different video that has captions enabled.');
      } else if (status === 429) {
        throw new Error('Rate limit exceeded. Please wait a moment and try again.');
      } else {
        throw new Error(`Supadata API error (${status}): ${statusText}`);
      }
    }
    
    // Handle network errors
    if (error.code === 'ECONNABORTED') {
      throw new Error('Request timeout. Please try again or use a different video.');
    }
    
    if (error.code === 'ENOTFOUND' || error.code === 'ECONNREFUSED') {
      throw new Error('Unable to connect to Supadata API. Please check your internet connection.');
    }
    
    // Handle different types of transcript errors
    if (error.message.includes('No transcript available') ||
        error.message.includes('Transcript is disabled') ||
        error.message.includes('No transcripts found') ||
        error.message.includes('Captions not available')) {
      throw new Error('This video does not have captions/subtitles available. Please try a different video that has captions enabled.');
    }
    
    if (error.message.includes('Video unavailable') || 
        error.message.includes('Private video') ||
        error.message.includes('Video not found') ||
        error.message.includes('not accessible')) {
      throw new Error('This video is not accessible (it may be private, deleted, or restricted). Please try a different video.');
    }
    
    if (error.message.includes('Invalid YouTube URL')) {
      throw new Error('Invalid YouTube URL format. Please provide a valid YouTube video URL.');
    }
    
    // Generic error for other cases
    throw new Error(`Failed to fetch transcript: ${error.message}. Please try a different video with captions available.`);
  }
};

/**
 * Generate MCQ questions using Gemini AI
 */
const generateQuestionsWithGemini = async (transcript, questionCount = 10, difficulty = 'mixed') => {
  try {
    // Check if API key is available
    if (!GEMINI_API_KEY) {
      throw new Error('Gemini API key not configured. Please set GEMINI_API_KEY environment variable.');
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });

    const difficultyInstruction = difficulty === 'mixed' 
      ? 'Mix of easy, medium, and hard questions'
      : `All questions should be ${difficulty} level`;

    const prompt = `
Based on the following video transcript, generate ${questionCount} multiple-choice questions (MCQs) for educational practice.

TRANSCRIPT:
${transcript.substring(0, 8000)} ${transcript.length > 8000 ? '...' : ''}

REQUIREMENTS:
1. Generate exactly ${questionCount} questions
2. ${difficultyInstruction}
3. Each question should have 4 options (A, B, C, D)
4. Include the correct answer index (0-3)
5. Provide detailed explanations for each answer
6. Identify the main topic/subject area
7. Questions should test understanding, not just memorization
8. Cover different aspects of the content

RESPONSE FORMAT (JSON only):
{
  "questions": [
    {
      "question": "Question text here?",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctAnswer": 0,
      "explanation": "Detailed explanation of why this is correct...",
      "difficulty": "easy|medium|hard",
      "topic": "Main topic/subject area"
    }
  ]
}

Generate questions that would help someone learn and understand the key concepts from this content.
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Parse the JSON response with better error handling
    let jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Invalid response format from AI');
    }

    let parsedResponse;
    try {
      // Clean up the JSON string to handle common formatting issues
      let jsonString = jsonMatch[0];
      
      // Remove any trailing commas before closing brackets/braces
      jsonString = jsonString.replace(/,(\s*[}\]])/g, '$1');
      
      // Remove any markdown code block markers
      jsonString = jsonString.replace(/```json\s*/g, '').replace(/```\s*/g, '');
      
      parsedResponse = JSON.parse(jsonString);
    } catch (parseError) {
      console.error('JSON parsing failed:', parseError.message);
      console.error('Raw AI response:', text);
      throw new Error('Invalid JSON response from AI');
    }
    
    if (!parsedResponse.questions || !Array.isArray(parsedResponse.questions)) {
      throw new Error('Invalid questions format from AI');
    }

    // Transform to our question format
    const questions = parsedResponse.questions.map((q, index) => ({
      id: index + 1,
      question: q.question,
      options: q.options,
      correctAnswer: q.correctAnswer,
      explanation: q.explanation,
      difficulty: q.difficulty,
      topic: q.topic
    }));

    return questions;
  } catch (error) {
    console.error('Error generating questions with Gemini:', error);
    
    // Handle specific API errors
    if (error.message.includes('API key') || error.status === 401) {
      throw new Error('Gemini API key is invalid or not configured. Please check your environment variables.');
    }
    
    if (error.message.includes('quota') || error.message.includes('rate limit') || error.status === 429) {
      throw new Error('Gemini API quota exceeded or rate limited. Please try again in a few minutes.');
    }
    
    if (error.message.includes('overloaded') || error.status === 503) {
      throw new Error('Gemini API service is temporarily overloaded. Please try again in a few minutes.');
    }
    
    if (error.message.includes('not found') || error.status === 404) {
      throw new Error('Gemini model not found. The service may be updating, please try again later.');
    }
    
    throw new Error(`Failed to generate questions: ${error.message}`);
  }
};

/**
 * Generate flashcards using Gemini AI
 */
const generateFlashcardsWithGemini = async (transcript, cardCount = 10, difficulty = 'mixed') => {
  try {
    // Check if API key is available
    if (!GEMINI_API_KEY) {
      throw new Error('Gemini API key not configured. Please set GEMINI_API_KEY environment variable.');
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });

    const difficultyInstruction = difficulty === 'mixed' 
      ? 'Mix of easy, medium, and hard concepts'
      : `All flashcards should be ${difficulty} level`;

    const prompt = `
Based on the following video transcript, generate ${cardCount} educational flashcards for study and review.

TRANSCRIPT:
${transcript.substring(0, 8000)} ${transcript.length > 8000 ? '...' : ''}

REQUIREMENTS:
1. Generate exactly ${cardCount} flashcards
2. ${difficultyInstruction}
3. Front side should be a clear, concise question or prompt
4. Back side should provide a comprehensive answer or explanation
5. Focus on key concepts, definitions, and important points
6. Include topic/subject area for each card
7. Cards should aid in memorization and understanding

RESPONSE FORMAT (JSON only):
{
  "flashcards": [
    {
      "front": "Question or concept prompt",
      "back": "Detailed answer or explanation",
      "difficulty": "easy|medium|hard",
      "topic": "Main topic/subject area",
      "explanation": "Additional context if needed"
    }
  ]
}

Create flashcards that would help someone learn and remember the key concepts from this content.
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Parse the JSON response with better error handling
    let jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Invalid response format from AI');
    }

    let parsedResponse;
    try {
      // Clean up the JSON string to handle common formatting issues
      let jsonString = jsonMatch[0];
      
      // Remove any trailing commas before closing brackets/braces
      jsonString = jsonString.replace(/,(\s*[}\]])/g, '$1');
      
      // Remove any markdown code block markers
      jsonString = jsonString.replace(/```json\s*/g, '').replace(/```\s*/g, '');
      
      parsedResponse = JSON.parse(jsonString);
    } catch (parseError) {
      console.error('JSON parsing failed:', parseError.message);
      console.error('Raw AI response:', text);
      throw new Error('Invalid JSON response from AI');
    }
    
    if (!parsedResponse.flashcards || !Array.isArray(parsedResponse.flashcards)) {
      throw new Error('Invalid flashcards format from AI');
    }

    // Transform to our flashcard format
    const flashcards = parsedResponse.flashcards.map((card, index) => ({
      id: index + 1,
      front: card.front,
      back: card.back,
      difficulty: card.difficulty,
      topic: card.topic,
      explanation: card.explanation
    }));

    return flashcards;
  } catch (error) {
    console.error('Error generating flashcards with Gemini:', error);
    
    // Handle specific API errors with status codes
    if (error.status === 429) {
      throw new Error('Gemini API quota exceeded or rate limited. Please try again later. You may need to wait or upgrade your API plan.');
    }
    
    if (error.status === 503) {
      throw new Error('Gemini API service is temporarily overloaded. Please try again in a few minutes.');
    }
    
    if (error.status === 404) {
      throw new Error('Gemini model not found. The specified model may not be available or has been deprecated.');
    }
    
    if (error.message.includes('API key')) {
      throw new Error('Gemini API key is invalid or not configured. Please check your environment variables.');
    }
    
    if (error.message.includes('quota') || error.message.includes('rate limit')) {
      throw new Error('Gemini API quota exceeded or rate limited. Please try again later.');
    }
    
    throw new Error(`Failed to generate flashcards: ${error.message}`);
  }
};

/**
 * Generate questions from YouTube URL
 */
const generateQuestions = async (req, res) => {
  try {
    const { videoUrl, questionCount = 10, difficulty = 'mixed' } = req.body;

    if (!videoUrl) {
      return res.status(400).json({ 
        error: 'YouTube URL is required',
        success: false 
      });
    }

    console.log(`Generating ${questionCount} questions from: ${videoUrl}`);

    // Get transcript
    const transcript = await getYouTubeTranscript(videoUrl);

    // Generate questions
    const questions = await generateQuestionsWithGemini(transcript, questionCount, difficulty);

    // Get video info
    const videoId = extractVideoId(videoUrl);
    const videoInfo = {
      title: `YouTube Video (${videoId})`,
      videoId
    };

    console.log(`Successfully generated ${questions.length} questions`);

    res.json({
      success: true,
      questions,
      videoInfo,
      transcript: transcript.substring(0, 500) + '...' // Send preview of transcript
    });

  } catch (error) {
    console.error('Error in generateQuestions:', error);
    res.status(500).json({ 
      error: error.message || 'Failed to generate questions from YouTube video',
      success: false
    });
  }
};

/**
 * Generate flashcards from YouTube URL
 */
const generateFlashcards = async (req, res) => {
  try {
    const { videoUrl, cardCount = 10, difficulty = 'mixed' } = req.body;

    if (!videoUrl) {
      return res.status(400).json({ 
        error: 'YouTube URL is required',
        success: false 
      });
    }

    console.log(`Generating ${cardCount} flashcards from: ${videoUrl}`);

    // Get transcript
    const transcript = await getYouTubeTranscript(videoUrl);

    // Generate flashcards
    const flashcards = await generateFlashcardsWithGemini(transcript, cardCount, difficulty);

    // Get video info
    const videoId = extractVideoId(videoUrl);
    const videoInfo = {
      title: `YouTube Video (${videoId})`,
      videoId
    };

    console.log(`Successfully generated ${flashcards.length} flashcards`);

    res.json({
      success: true,
      flashcards,
      videoInfo,
      transcript: transcript.substring(0, 500) + '...' // Send preview of transcript
    });

  } catch (error) {
    console.error('Error in generateFlashcards:', error);
    res.status(500).json({ 
      error: error.message || 'Failed to generate flashcards from YouTube video',
      success: false
    });
  }
};

/**
 * Get video info and validate URL
 */
const getVideoInfo = async (req, res) => {
  try {
    const { videoUrl } = req.body;

    if (!videoUrl) {
      return res.status(400).json({ error: 'YouTube URL is required' });
    }

    const videoId = extractVideoId(videoUrl);
    if (!videoId) {
      return res.status(400).json({ error: 'Invalid YouTube URL format' });
    }

    // Try to fetch transcript to validate video exists and has transcript
    try {
      console.log(`Validating video: ${videoUrl}`);
      const transcript = await getYouTubeTranscript(videoUrl);
      const videoInfo = {
        title: `YouTube Video (${videoId})`,
        videoId,
        hasTranscript: true,
        transcriptLength: transcript.length
      };

      console.log(`Video validated successfully: ${videoId}`);
      res.json({
        success: true,
        videoInfo
      });
    } catch (error) {
      console.log(`Video validation failed: ${error.message}`);
      res.status(400).json({ 
        error: error.message,
        success: false
      });
    }

  } catch (error) {
    console.error('Error in getVideoInfo:', error);
    res.status(500).json({ 
      error: 'Failed to validate YouTube video',
      success: false
    });
  }
};

/**
 * Get video transcript only
 */
const getTranscript = async (req, res) => {
  try {
    const { videoUrl } = req.body;

    if (!videoUrl) {
      return res.status(400).json({ error: 'YouTube URL is required' });
    }

    const videoId = extractVideoId(videoUrl);
    if (!videoId) {
      return res.status(400).json({ error: 'Invalid YouTube URL format' });
    }

    console.log(`Getting transcript for: ${videoUrl}`);
    const transcript = await getYouTubeTranscript(videoUrl);
    
    console.log(`Transcript retrieved successfully: ${transcript.length} characters`);
    res.json({
      success: true,
      transcript,
      videoInfo: {
        title: `YouTube Video (${videoId})`,
        videoId,
        transcriptLength: transcript.length
      }
    });

  } catch (error) {
    console.error('Error in getTranscript:', error);
    res.status(500).json({ 
      error: error.message || 'Failed to get transcript',
      success: false
    });
  }
};

module.exports = {
  generateQuestions,
  generateFlashcards,
  getVideoInfo,
  getTranscript
};
