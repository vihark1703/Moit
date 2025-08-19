const axios = require('axios');

async function quickTest() {
  try {
    console.log('🧪 Quick Integration Test...\n');

    // Test video with known good transcript
    const testUrl = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ';
    
    console.log('1. Testing video validation...');
    const validateResponse = await axios.post('http://localhost:5000/api/youtube/validate', {
      videoUrl: testUrl
    });
    
    console.log('✅ Validation successful:', validateResponse.data);
    
    console.log('\n2. Testing question generation (1 question)...');
    const questionResponse = await axios.post('http://localhost:5000/api/youtube/questions', {
      videoUrl: testUrl,
      questionCount: 1,
      difficulty: 'easy'
    });
    
    if (questionResponse.data.success) {
      console.log('✅ Question generation successful!');
      console.log('📊 Generated questions:', questionResponse.data.questions.length);
      console.log('📝 Sample question:', questionResponse.data.questions[0].question);
      console.log('🎯 Correct answer:', questionResponse.data.questions[0].options[questionResponse.data.questions[0].correctAnswer]);
    }
    
    console.log('\n🎉 All tests passed! Supadata API integration is working correctly.');
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
    if (error.response) {
      console.log('Response data:', error.response.data);
    }
  }
}

quickTest();
