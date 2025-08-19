# Backend Tests

This folder contains all the test files for the backend services.

## Test Files

- **env-check.js** - Checks environment variables configuration
- **quick-test.js** - Quick functionality test
- **test-api-direct.js** - Direct API endpoint testing
- **test-flashcards.js** - Flashcard generation testing
- **test-gemini.js** - Gemini AI model testing
- **test-single.js** - Single component testing
- **test-youtube.js** - Comprehensive YouTube integration testing

## Running Tests

From the backend directory:

```bash
# Run individual tests
node tests/test-youtube.js
node tests/test-flashcards.js
node tests/test-gemini.js

# Or run from the tests directory
cd tests
node test-youtube.js
```

## Requirements

- Backend server must be running on port 5000
- Environment variables must be configured (.env file)
- Internet connection for API calls

## Notes

These are development/testing files and should not be included in production deployments.
