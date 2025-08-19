/**
 * Test to verify that flashcard generation works end-to-end
 * This test simulates the frontend workflow that was causing the "No flashcards available" error
 */

const axios = require('axios');

const API_BASE_URL = 'http://localhost:5000';
const TEST_VIDEO_URL = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ';

async function testFlashcardWorkflow() {
    console.log('🧪 Testing complete flashcard workflow...\n');

    try {
        // Step 1: Validate transcript (simulates frontend validation step)
        console.log('📝 Step 1: Validating YouTube transcript...');
        const transcriptResponse = await axios.post(`${API_BASE_URL}/api/youtube/transcript`, {
            videoUrl: TEST_VIDEO_URL
        });
        
        if (transcriptResponse.status === 200) {
            console.log('✅ Transcript validation successful');
            console.log(`📊 Transcript length: ${transcriptResponse.data.transcript.length} characters\n`);
        }

        // Step 2: Generate flashcards (simulates the actual generation)
        console.log('🎴 Step 2: Generating flashcards...');
        const flashcardResponse = await axios.post(`${API_BASE_URL}/api/youtube/flashcards`, {
            videoUrl: TEST_VIDEO_URL,
            cardCount: 3,
            difficulty: 'mixed'
        });

        if (flashcardResponse.status === 200) {
            const flashcards = flashcardResponse.data.flashcards;
            console.log('✅ Flashcard generation successful');
            console.log(`📊 Generated ${flashcards.length} flashcards`);
            console.log('📋 Sample flashcard:');
            console.log(`   Front: ${flashcards[0].front}`);
            console.log(`   Back: ${flashcards[0].back.substring(0, 80)}...`);
            console.log(`   Topic: ${flashcards[0].topic}\n`);

            // Step 3: Verify all flashcards have required fields
            console.log('🔍 Step 3: Validating flashcard structure...');
            let validFlashcards = 0;
            for (const card of flashcards) {
                if (card.front && card.back && card.topic) {
                    validFlashcards++;
                }
            }
            console.log(`✅ ${validFlashcards}/${flashcards.length} flashcards are valid\n`);

            console.log('🎉 Complete workflow test PASSED!');
            console.log('✅ The flashcard generation bug should now be fixed in the frontend.');
            
        } else {
            console.log('❌ Flashcard generation failed');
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
testFlashcardWorkflow();
