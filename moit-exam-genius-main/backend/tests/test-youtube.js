const axios = require('axios');

const API_BASE_URL = 'http://localhost:5000/api';
const SUPADATA_API_KEY = 'sd_2c594ed747a5b2feff13a942434ff35b';

async function testSupadataAPI() {
  console.log('🧪 Testing Supadata API directly...\n');

  try {
    const testVideoUrl = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ';
    
    console.log('Testing direct Supadata API call...');
    const response = await axios.get('https://api.supadata.ai/v1/transcript', {
      params: { url: testVideoUrl },
      headers: { 'x-api-key': SUPADATA_API_KEY },
      timeout: 30000
    });

    console.log('✅ Supadata API Response Status:', response.status);
    console.log('📊 Response Data Structure:', Object.keys(response.data));
    
    if (response.data.content) {
      console.log('✅ Transcript found!');
      
      // Handle array of transcript segments
      let transcriptText;
      if (Array.isArray(response.data.content)) {
        transcriptText = response.data.content
          .map(segment => {
            if (typeof segment === 'string') return segment;
            if (segment.text) return segment.text;
            if (segment.content) return segment.content;
            return String(segment);
          })
          .join(' ');
      } else {
        transcriptText = String(response.data.content);
      }
      
      console.log('📝 Preview:', transcriptText.substring(0, 200) + '...');
      console.log('📏 Length:', transcriptText.length, 'characters');
    } else {
      console.log('❌ No transcript content found');
      console.log('Response data:', response.data);
    }

  } catch (error) {
    console.error('❌ Supadata API test failed:', error.message);
    if (error.response) {
      console.log('Status:', error.response.status);
      console.log('Data:', error.response.data);
    }
  }
}

async function testYouTubeAPI() {
  console.log('🧪 Testing YouTube API functionality...\n');

  try {
    // Test 1: Health Check
    console.log('1. Testing health check...');
    const healthResponse = await axios.get(`${API_BASE_URL}/youtube/health`);
    
    if (healthResponse.status === 200) {
      console.log('✅ Health check passed:', healthResponse.data);
    } else {
      console.log('❌ Health check failed:', healthResponse.data);
      return;
    }

    // Test 2: Video Validation
    console.log('\n2. Testing video validation...');
    const testVideoUrl = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ';
    
    const validateResponse = await axios.post(`${API_BASE_URL}/youtube/validate`, {
      videoUrl: testVideoUrl
    });
    
    if (validateResponse.status === 200) {
      console.log('✅ Video validation passed:', validateResponse.data);
    } else {
      console.log('❌ Video validation failed:', validateResponse.data);
      return;
    }

    // Test 3: Generate Questions (small test)
    console.log('\n3. Testing question generation...');
    const questionsResponse = await axios.post(`${API_BASE_URL}/youtube/questions`, {
      videoUrl: testVideoUrl,
      questionCount: 2,
      difficulty: 'easy'
    });
    
    if (questionsResponse.status === 200) {
      console.log('✅ Question generation passed!');
      console.log(`Generated ${questionsResponse.data.questions?.length || 0} questions`);
      if (questionsResponse.data.questions && questionsResponse.data.questions.length > 0) {
        console.log('Sample question:', questionsResponse.data.questions[0].question.substring(0, 100) + '...');
      }
    } else {
      console.log('❌ Question generation failed:', questionsResponse.data);
    }

    console.log('\n🎉 Testing completed!');
    
  } catch (error) {
    console.error('❌ Test failed with error:', error.message);
    if (error.response) {
      console.log('Status:', error.response.status);
      console.log('Data:', error.response.data);
    }
    console.log('\nTroubleshooting tips:');
    console.log('1. Ensure backend server is running: node index.js');
    console.log('2. Check if port 5000 is available');
    console.log('3. Verify Supadata API key is configured');
    console.log('4. Check internet connection');
  }
}

// Run tests
async function runAllTests() {
  await testSupadataAPI();
  console.log('\n' + '='.repeat(50) + '\n');
  await testYouTubeAPI();
}

runAllTests();
