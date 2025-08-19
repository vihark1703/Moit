const axios = require('axios');

// Supadata API configuration
const SUPADATA_API_KEY = 'sd_2c594ed747a5b2feff13a942434ff35b';
const SUPADATA_API_ENDPOINT = 'https://api.supadata.ai/v1/transcript';

const testSingleVideo = async () => {
  try {
    // Try multiple known educational videos
    const testVideos = [
      { url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', name: 'Rick Roll (Popular)' },
      { url: 'https://www.youtube.com/watch?v=kLlV-0f1ews', name: 'MIT OpenCourseWare' },
      { url: 'https://www.youtube.com/watch?v=tPEE9ZwTmy0', name: 'Khan Academy' },
      { url: 'https://www.youtube.com/watch?v=nKIu9yen5nc', name: 'CrashCourse' },
      { url: 'https://www.youtube.com/watch?v=YQHsXMglC9A', name: 'TED-Ed' }
    ];

    for (const video of testVideos) {
      console.log(`\n🧪 Testing: ${video.name}`);
      console.log(`URL: ${video.url}`);
      
      try {
        const response = await axios.get(SUPADATA_API_ENDPOINT, {
          params: { url: video.url },
          headers: { 'x-api-key': SUPADATA_API_KEY },
          timeout: 30000
        });

        console.log(`📊 API Status: ${response.status}`);
        
        if (response.data && response.data.content) {
          let content = response.data.content;
          
          // Handle array format from Supadata API
          if (Array.isArray(content)) {
            content = content
              .map(segment => {
                if (typeof segment === 'string') return segment;
                if (segment.text) return segment.text;
                if (segment.content) return segment.content;
                return String(segment);
              })
              .join(' ');
          } else {
            content = String(content);
          }
          
          const transcriptLength = content.length;
          console.log(`✅ SUCCESS: Found transcript (${transcriptLength} characters)`);
          console.log(`📝 Preview: ${content.substring(0, 200)}...`);
          console.log('✅ This video works! Use this for testing.');
          return; // Exit after finding first working video
        } else {
          console.log(`❌ No transcript content found`);
          console.log('Response data keys:', Object.keys(response.data || {}));
          console.log('Sample data:', JSON.stringify(response.data, null, 2).substring(0, 500));
        }
        
      } catch (err) {
        console.log(`❌ Failed: ${err.message}`);
        if (err.response) {
          console.log(`   Status: ${err.response.status}`);
          console.log(`   Data:`, err.response.data);
        }
      }
    }

  } catch (error) {
    console.error('🚨 Unexpected error:', error.message);
  }
};

console.log('🧪 Testing Supadata API with multiple videos...\n');
testSingleVideo();
