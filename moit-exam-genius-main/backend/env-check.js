require('dotenv').config({ path: './.env' });

console.log('Environment variables check:');
console.log('GEMINI_API_KEY:', process.env.GEMINI_API_KEY ? 'Set' : 'Not set');
console.log('SUPADATA_API_KEY:', process.env.SUPADATA_API_KEY ? 'Set' : 'Not set');
console.log('MONGO_URI:', process.env.MONGO_URI ? 'Set' : 'Not set');

if (process.env.GEMINI_API_KEY) {
  console.log('GEMINI_API_KEY starts with:', process.env.GEMINI_API_KEY.substring(0, 20) + '...');
}
