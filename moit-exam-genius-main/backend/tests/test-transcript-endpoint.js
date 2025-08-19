const axios = require('axios');

async function testTranscriptEndpoint() {
  try {
    console.log('🧪 Testing new transcript endpoint...\n');
    
    const response = await axios.post('http://localhost:5000/api/youtube/transcript', {
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
    }, {
      headers: {
        'Content-Type': 'application/json'
      },
      timeout: 30000
    });
    
    console.log('✅ Transcript Endpoint Status:', response.status);
    console.log('✅ Video Info:', response.data.videoInfo);
    console.log('✅ Transcript Length:', response.data.transcript.length);
    console.log('📝 Transcript Preview:', response.data.transcript.substring(0, 200) + '...');
    
  } catch (error) {
    console.error('❌ Transcript endpoint test failed:', error.message);
    if (error.response) {
      console.log('Status:', error.response.status);
      console.log('Error Data:', error.response.data);
    }
  }
}

testTranscriptEndpoint();
