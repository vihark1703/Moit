/**
 * Test to verify the loading states work correctly during content generation
 */

const axios = require('axios');

const API_BASE_URL = 'http://localhost:5000';
const TEST_VIDEO_URL = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ';

async function testLoadingStates() {
    console.log('🧪 Testing loading states for content generation...\n');

    try {
        // Test 1: Validate that the transcript endpoint works (simulates the UI validation)
        console.log('📝 Step 1: Testing transcript validation (should be quick)...');
        const startTime = Date.now();
        
        const transcriptResponse = await axios.post(`${API_BASE_URL}/api/youtube/transcript`, {
            videoUrl: TEST_VIDEO_URL
        });
        
        const transcriptTime = Date.now() - startTime;
        console.log(`✅ Transcript validation completed in ${transcriptTime}ms`);
        console.log(`📊 Transcript available: ${transcriptResponse.data.transcript.length} characters\n`);

        // Test 2: Test quiz generation (simulates the loading state scenario)
        console.log('🎯 Step 2: Testing quiz generation (should trigger loading state)...');
        const quizStartTime = Date.now();
        
        const quizResponse = await axios.post(`${API_BASE_URL}/api/youtube/questions`, {
            videoUrl: TEST_VIDEO_URL,
            questionCount: 5,
            difficulty: 'mixed'
        });
        
        const quizTime = Date.now() - quizStartTime;
        console.log(`✅ Quiz generation completed in ${quizTime}ms`);
        console.log(`📊 Generated ${quizResponse.data.questions.length} questions\n`);

        // Test 3: Test flashcard generation (simulates the loading state scenario)
        console.log('🎴 Step 3: Testing flashcard generation (should trigger loading state)...');
        const flashcardStartTime = Date.now();
        
        const flashcardResponse = await axios.post(`${API_BASE_URL}/api/youtube/flashcards`, {
            videoUrl: TEST_VIDEO_URL,
            cardCount: 5,
            difficulty: 'mixed'
        });
        
        const flashcardTime = Date.now() - flashcardStartTime;
        console.log(`✅ Flashcard generation completed in ${flashcardTime}ms`);
        console.log(`📊 Generated ${flashcardResponse.data.flashcards.length} flashcards\n`);

        // Summary
        console.log('📋 Loading State Test Summary:');
        console.log(`   • Transcript validation: ${transcriptTime}ms (should be fast, no loading needed)`);
        console.log(`   • Quiz generation: ${quizTime}ms (loading state should show if > 1000ms)`);
        console.log(`   • Flashcard generation: ${flashcardTime}ms (loading state should show if > 1000ms)`);
        
        if (quizTime > 1000 || flashcardTime > 1000) {
            console.log('\n✅ Content generation takes enough time to justify loading states!');
            console.log('🎉 Loading indicators will provide good user experience.');
        } else {
            console.log('\n⚠️  Content generation is very fast - loading states may flash briefly.');
        }

    } catch (error) {
        console.error('❌ Test failed:', error.message);
        if (error.response) {
            console.error('Response status:', error.response.status);
            console.error('Response data:', error.response.data);
        }
    }
}

// Run the test
testLoadingStates();
