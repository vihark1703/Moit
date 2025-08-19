# MOIT Exam Genius

AI-powered learning platform that transforms documents, videos, and audio into interactive MCQ tests with adaptive learning algorithms. Features include YouTube video transcript-based question generation using Google Gemini AI.

## 🚀 Features

- **Interactive Practice Sessions**: Multiple choice questions and flashcards
- **YouTube Integration**: Generate questions from any educational YouTube video
- **AI-Powered Content**: Google Gemini Pro generates educational content
- **Adaptive Learning**: Personalized difficulty adjustment
- **Performance Analytics**: Track progress and identify weak areas
- **Multi-Format Support**: Documents, videos, and audio content
- **Responsive Design**: Mobile-first approach with progressive enhancement

## 🛠️ Technology Stack

- **Frontend**: Vite + React + TypeScript + shadcn/ui + Tailwind CSS
- **Backend**: Node.js + Express + MongoDB
- **AI Integration**: Google Gemini Pro API
- **Authentication**: Clerk with OAuth support
- **Styling**: Tailwind CSS with CSS variables theming

## 🎥 YouTube Practice Feature

Generate practice questions and flashcards from any YouTube video using AI:

1. **Video Transcript Extraction**: Automatically extracts transcripts
2. **AI Content Generation**: Uses Gemini Pro to create educational content
3. **Flexible Difficulty**: Easy, medium, hard, or mixed difficulty levels
4. **Real-time Processing**: Live feedback during content generation

### Supported YouTube URL Formats
- `https://www.youtube.com/watch?v=VIDEO_ID`
- `https://youtu.be/VIDEO_ID`
- `https://www.youtube.com/embed/VIDEO_ID`

## 🚀 Quick Start

### Option 1: Auto-Start (Windows)
```bash
# Run the startup script
./start-servers.ps1
# or
./start-servers.bat
```

### Option 2: Manual Setup
```bash
# Clone the repository
git clone <YOUR_GIT_URL>
cd moit-exam-genius

# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install youtube-transcript @google/generative-ai

# Start backend server (Terminal 1)
cd backend
node index.js
# Backend runs on http://localhost:5000

# Start frontend server (Terminal 2)
cd ..
npm run dev
# Frontend runs on http://localhost:8081
```

## 📝 Usage

1. **Access Application**: Open http://localhost:8081
2. **Navigate to Practice**: Go to Practice page
3. **Choose Content Source**: Select "YouTube Video" 
4. **Enter YouTube URL**: Paste any educational video URL
5. **Configure Settings**: Choose study mode, difficulty, and question count
6. **Generate Content**: Click "Generate Questions/Flashcards"
7. **Start Practicing**: Use the generated content for learning

## 🔧 API Endpoints

### YouTube API (`http://localhost:5000/api/youtube/`)
- `GET /health` - Health check
- `POST /validate` - Validate YouTube URL
- `POST /questions` - Generate questions from video
- `POST /flashcards` - Generate flashcards from video

## 🐛 Troubleshooting

### Backend Connection Issues
1. Ensure backend server is running on port 5000
2. Check console for connection errors
3. Use "Test Connection" button in the app
4. Verify CORS configuration allows localhost:8081

### YouTube Feature Issues
1. **No Transcript Available**: Some videos don't have transcripts
2. **Invalid URL**: Ensure YouTube URL format is correct
3. **AI Generation Fails**: Check API key and network connection
4. **Long Processing Time**: Normal for 30-60 seconds

📖 **Detailed Troubleshooting**: See [YOUTUBE_TROUBLESHOOTING.md](./YOUTUBE_TROUBLESHOOTING.md) for comprehensive troubleshooting guide, working video examples, and testing procedures.

## 📚 Documentation

- [Dashboard Documentation](./docs/DASHBOARD_PAGE_DOCUMENTATION.md)
- [Analytics Documentation](./docs/ANALYTICS_PAGE_DOCUMENTATION.md)
- [Authentication Documentation](./docs/AUTHENTICATION_PAGES_DOCUMENTATION.md)
- [YouTube Feature Documentation](./docs/YOUTUBE_PRACTICE_FEATURE.md)
- [UI Design System](./docs/UI_DESIGN_SYSTEM_DOCUMENTATION.md)

## 🔒 Environment Variables

Create `.env` files in both root and backend directories:

### Frontend `.env`
```env
VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
```

### Backend `backend/.env`
```env
MONGODB_URI=mongodb://...
CLERK_WEBHOOK_SECRET=whsec_...
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.
