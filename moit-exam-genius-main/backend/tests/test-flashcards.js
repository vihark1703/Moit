const axios = require('axios');

async function testFlashcards() {
  try {
    console.log('🧪 Testing flashcard generation...\n');
    
    const response = await axios.post('http://localhost:5000/api/youtube/flashcards', {
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      cardCount: 3,
      difficulty: 'easy'
    }, {
      headers: {
        'Content-Type': 'application/json'
      },
      timeout: 60000
    });
    
    console.log('✅ Flashcard Generation Status:', response.status);
    console.log('✅ Generated Flashcards:', response.data.flashcards.length);
    console.log('First Flashcard:', {
      front: response.data.flashcards[0].front,
      back: response.data.flashcards[0].back.substring(0, 100) + '...',
      topic: response.data.flashcards[0].topic
    });
    
  } catch (error) {
    console.error('❌ Flashcard test failed:', error.message);
    if (error.response) {
      console.log('Status:', error.response.status);
      console.log('Error Data:', error.response.data);
    }
  }
}

testFlashcards();
