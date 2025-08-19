require('dotenv').config({ path: './.env' });
const { GoogleGenerativeAI } = require('@google/generative-ai');

async function testGeminiAPI() {
  try {
    console.log('🧪 Testing Gemini API...\n');
    
    const GEMINI_API_KEY = process.env.GEMINI_API_KEY || 'AIzaSyC9-buv_zPqirinK0_m96GfGTZwzrGVQbo';
    console.log('Using API Key:', GEMINI_API_KEY.substring(0, 20) + '...');
    
    const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
    
    // Try different models in order of preference
    const modelsToTry = [
      'gemini-2.0-flash-exp',
      'gemini-1.5-flash',
      'gemini-1.5-pro',
      'gemini-pro'
    ];
    
    for (const modelName of modelsToTry) {
      try {
        console.log(`\n🔄 Trying model: ${modelName}`);
        const model = genAI.getGenerativeModel({ model: modelName });
        
        const prompt = "Generate a simple test question about cats.";
        
        console.log('Sending test prompt to Gemini...');
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        console.log(`✅ ${modelName} is working!`);
        console.log('Response:', text.substring(0, 200) + '...');
        return; // Success! Exit the function
        
      } catch (modelError) {
        console.error(`❌ ${modelName} failed:`, modelError.message);
        if (modelError.status === 404) {
          console.log(`   Model ${modelName} not found, trying next...`);
          continue;
        }
        if (modelError.status === 429) {
          console.log(`   Model ${modelName} quota exceeded, trying next...`);
          continue;
        }
        // For other errors, also try the next model
        console.log(`   Trying next model...`);
      }
    }
    
    console.error('❌ All models failed or are unavailable');
    
  } catch (error) {
    console.error('❌ Gemini API test failed:', error.message);
    console.error('Full error:', error);
  }
}

testGeminiAPI();
