const axios = require('axios');

async function testNewWorkflow() {
  try {
    console.log('🧪 Testing New YouTube Workflow...\n');
    
    // Step 1: Get transcript first (validation step)
    console.log('Step 1: Getting transcript for validation...');
    const transcriptResponse = await axios.post('http://localhost:5000/api/youtube/transcript', {
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
    }, {
      headers: { 'Content-Type': 'application/json' },
      timeout: 30000
    });
    
    console.log('✅ Transcript retrieved:', transcriptResponse.data.transcript.length, 'characters');
    console.log('✅ Video Info:', transcriptResponse.data.videoInfo);
    
    // Step 2: Now generate questions with specific settings
    console.log('\nStep 2: Generating questions with user-selected settings...');
    const questionsResponse = await axios.post('http://localhost:5000/api/youtube/questions', {
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      questionCount: 3,
      difficulty: 'easy'
    }, {
      headers: { 'Content-Type': 'application/json' },
      timeout: 60000
    });
    
    console.log('✅ Questions generated:', questionsResponse.data.questions.length);
    console.log('First Question:', questionsResponse.data.questions[0].question);
    
    // Step 3: Generate flashcards with different settings
    console.log('\nStep 3: Generating flashcards with different settings...');
    const flashcardsResponse = await axios.post('http://localhost:5000/api/youtube/flashcards', {
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      cardCount: 2,
      difficulty: 'medium'
    }, {
      headers: { 'Content-Type': 'application/json' },
      timeout: 60000
    });
    
    console.log('✅ Flashcards generated:', flashcardsResponse.data.flashcards.length);
    console.log('First Flashcard Front:', flashcardsResponse.data.flashcards[0].front);
    
    console.log('\n🎉 New workflow test completed successfully!');
    
  } catch (error) {
    console.error('❌ Workflow test failed:', error.message);
    if (error.response) {
      console.log('Status:', error.response.status);
      console.log('Error Data:', error.response.data);
    }
  }
}

testNewWorkflow();
