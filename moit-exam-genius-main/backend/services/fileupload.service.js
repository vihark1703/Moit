// TODO: Integrate Gemini API here
const { GoogleGenerativeAI } = require('@google/generative-ai');
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Reuse the YouTube Gemini question generation logic for documents
async function generateQuestionsWithGemini(transcript, questionCount = 10, difficulty = 'mixed') {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });
    const difficultyInstruction = difficulty === 'mixed' 
      ? 'Mix of easy, medium, and hard questions'
      : `All questions should be ${difficulty} level`;
    const prompt = `\nBased on the following content, generate ${questionCount} multiple-choice questions (MCQs) for educational practice.\n\nCONTENT:\n${transcript.substring(0, 8000)}${transcript.length > 8000 ? '...' : ''}\n\nREQUIREMENTS:\n1. Generate exactly ${questionCount} questions\n2. ${difficultyInstruction}\n3. Each question should have 4 options (A, B, C, D)\n4. Include the correct answer index (0-3)\n5. Provide detailed explanations for each answer\n6. Identify the main topic/subject area\n7. Questions should test understanding, not just memorization\n8. Cover different aspects of the content\n\nRESPONSE FORMAT (JSON only):\n{\n  "questions": [\n    {\n      "question": "Question text here?",\n      "options": ["Option A", "Option B", "Option C", "Option D"],\n      "correctAnswer": 0,\n      "explanation": "Detailed explanation of why this is correct...",\n      "difficulty": "easy|medium|hard",\n      "topic": "Main topic/subject area"\n    }\n  ]\n}\n\nGenerate questions that would help someone learn and understand the key concepts from this content.\n`;
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    let jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Invalid response format from AI');
    }
    let parsedResponse;
    try {
      let jsonString = jsonMatch[0];
      jsonString = jsonString.replace(/,(\s*[}\]])/g, '$1');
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
}


const { extractTextFromPDF, extractTextFromDOCX } = require('./file_parsing');

async function extractTextFromFile(buffer, filename) {
  if (filename.endsWith('.txt')) {
    return buffer.toString('utf-8');
  }
  if (filename.endsWith('.pdf')) {
    return await extractTextFromPDF(buffer);
  }
  if (filename.endsWith('.docx')) {
    return await extractTextFromDOCX(buffer);
  }
  throw new Error('Only .txt, .pdf, and .docx files are supported');
}

exports.generateQuestionsFromFile = async (buffer, filename, questionCount = 10, difficulty = 'mixed') => {
  let fileText;
  try {
    fileText = await extractTextFromFile(buffer, filename);
    console.log('Extracted file text length:', fileText.length);
    console.log('Sample file text:', fileText.slice(0, 300));
  } catch (err) {
    console.error('File parsing error:', err);
    throw new Error('Failed to parse file: ' + err.message);
  }
  if (!fileText || fileText.trim().length === 0) {
    throw new Error('Uploaded file is empty or could not be read');
  }
  // Gemini API input token limit is ~8k tokens (~32k chars). We'll trim to 8000 chars for safety.
  const MAX_CHARS = 8000;
  if (fileText.length > MAX_CHARS) {
    console.warn('File text too large, trimming to', MAX_CHARS, 'characters.');
    fileText = fileText.slice(0, MAX_CHARS);
  }
  return await generateQuestionsWithGemini(fileText, questionCount, difficulty);
};
