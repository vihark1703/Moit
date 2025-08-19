const axios = require('axios');

async function testAPIDirectly() {
  try {
    console.log('🧪 Testing API endpoint directly...\n');
    
    const response = await axios.post('http://localhost:5000/api/youtube/questions', {
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      questionCount: 2,
      difficulty: 'easy'
    }, {
      headers: {
        'Content-Type': 'application/json'
      },
      timeout: 60000 // 60 second timeout for AI generation
    });
    
    console.log('✅ API Response Status:', response.status);
    console.log('✅ Generated Questions:', response.data.questions.length);
    console.log('First Question:', response.data.questions[0]);
    
  } catch (error) {
    console.error('❌ API test failed:', error.message);
    if (error.response) {
      console.log('Status:', error.response.status);
      console.log('Error Data:', error.response.data);
    }
  }
}

testAPIDirectly();
