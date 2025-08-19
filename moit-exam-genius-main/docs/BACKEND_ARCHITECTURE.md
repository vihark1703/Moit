# MOIT Exam Genius - Backend Architecture Suggestions

## 🏗️ Overall Architecture

### Recommended Tech Stack
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js or Fastify
- **Database**: PostgreSQL (primary) + Redis (caching)
- **File Storage**: AWS S3 or Cloudinary
- **Authentication**: Clerk (already integrated) + JWT
- **AI/ML**: OpenAI API or Google Gemini API
- **Background Jobs**: Bull Queue with Redis
- **Monitoring**: Sentry + Winston Logger

### Folder Structure
```
backend/
├── src/
│   ├── controllers/       # Route handlers
│   ├── middleware/        # Auth, validation, error handling
│   ├── models/           # Database models
│   ├── services/         # Business logic
│   ├── routes/           # API routes
│   ├── utils/            # Helper functions
│   ├── types/            # TypeScript types
│   ├── config/           # Configuration files
│   └── jobs/             # Background jobs
├── tests/                # Test files
├── docs/                 # API documentation
└── prisma/              # Database schema
```

## 🗄️ Database Schema

### Core Tables

#### Users
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  clerk_id VARCHAR(255) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  subscription_tier VARCHAR(50) DEFAULT 'free',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

#### Documents
```sql
CREATE TABLE documents (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  file_url TEXT NOT NULL,
  file_type VARCHAR(50) NOT NULL,
  file_size BIGINT NOT NULL,
  content_extracted BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

#### Questions (MCQs)
```sql
CREATE TABLE questions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  document_id UUID REFERENCES documents(id) ON DELETE CASCADE,
  question_text TEXT NOT NULL,
  options JSONB NOT NULL, -- Array of options
  correct_answer INTEGER NOT NULL,
  explanation TEXT,
  difficulty VARCHAR(20) DEFAULT 'medium',
  topic VARCHAR(255),
  subject VARCHAR(255),
  bloom_taxonomy VARCHAR(50),
  created_at TIMESTAMP DEFAULT NOW()
);
```

#### Test Sessions
```sql
CREATE TABLE test_sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  question_ids UUID[] NOT NULL,
  settings JSONB NOT NULL, -- time_limit, difficulty, etc.
  status VARCHAR(50) DEFAULT 'active',
  started_at TIMESTAMP DEFAULT NOW(),
  completed_at TIMESTAMP,
  total_score INTEGER,
  created_at TIMESTAMP DEFAULT NOW()
);
```

#### User Answers
```sql
CREATE TABLE user_answers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_id UUID REFERENCES test_sessions(id) ON DELETE CASCADE,
  question_id UUID REFERENCES questions(id) ON DELETE CASCADE,
  user_answer INTEGER,
  is_correct BOOLEAN,
  time_taken INTEGER, -- in seconds
  answered_at TIMESTAMP DEFAULT NOW()
);
```

#### Analytics Data
```sql
CREATE TABLE analytics_events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  event_type VARCHAR(100) NOT NULL,
  event_data JSONB NOT NULL,
  session_id UUID,
  created_at TIMESTAMP DEFAULT NOW()
);
```

#### Study Progress
```sql
CREATE TABLE study_progress (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  subject VARCHAR(255) NOT NULL,
  topic VARCHAR(255),
  total_questions INTEGER DEFAULT 0,
  correct_answers INTEGER DEFAULT 0,
  total_time_spent INTEGER DEFAULT 0, -- in minutes
  last_studied_at TIMESTAMP,
  mastery_level DECIMAL(3,2) DEFAULT 0.0, -- 0.0 to 1.0
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, subject, topic)
);
```

## 🚀 API Endpoints

### Authentication & Users
```typescript
// Auth endpoints (integrated with Clerk)
POST   /api/auth/webhook           // Clerk webhook for user sync
GET    /api/users/profile          // Get user profile
PUT    /api/users/profile          // Update user profile
DELETE /api/users/account          // Delete user account

// Subscription
POST   /api/users/upgrade          // Upgrade to premium
GET    /api/users/subscription     // Get subscription status
```

### Document Management
```typescript
// Document upload and processing
POST   /api/documents              // Upload document
GET    /api/documents              // List user documents
GET    /api/documents/:id          // Get document details
DELETE /api/documents/:id          // Delete document
POST   /api/documents/:id/process  // Trigger content extraction
GET    /api/documents/:id/content  // Get extracted content

// YouTube integration
POST   /api/documents/youtube      // Process YouTube URL
```

### Question Generation
```typescript
// MCQ generation
POST   /api/questions/generate     // Generate questions from document
GET    /api/questions              // List questions
GET    /api/questions/:id          // Get question details
PUT    /api/questions/:id          // Update question
DELETE /api/questions/:id          // Delete question

// Bulk operations
POST   /api/questions/bulk-generate // Generate multiple questions
POST   /api/questions/bulk-import   // Import questions from file
```

### Practice & Testing
```typescript
// Test sessions
POST   /api/sessions               // Create new test session
GET    /api/sessions               // List user sessions
GET    /api/sessions/:id           // Get session details
PUT    /api/sessions/:id           // Update session (pause/resume)
POST   /api/sessions/:id/complete  // Complete session

// Answers
POST   /api/sessions/:id/answers   // Submit answer
GET    /api/sessions/:id/answers   // Get session answers
PUT    /api/answers/:id            // Update answer

// Adaptive learning
GET    /api/questions/adaptive     // Get next adaptive question
POST   /api/adaptive/feedback      // Submit performance feedback
```

### Analytics & Progress
```typescript
// Analytics
GET    /api/analytics/overview     // Overall performance stats
GET    /api/analytics/performance  // Performance trends
GET    /api/analytics/subjects     // Subject-wise analytics
GET    /api/analytics/weak-areas   // Areas needing improvement
GET    /api/analytics/recommendations // Study recommendations

// Progress tracking
GET    /api/progress               // Get study progress
POST   /api/progress/update        // Update progress
GET    /api/progress/subjects      // Subject progress
GET    /api/progress/topics        // Topic-wise progress
```

## 🤖 AI/ML Integration

### Content Processing Pipeline
```typescript
// Document processing service
class DocumentProcessor {
  async extractText(fileUrl: string): Promise<string> {
    // Use PDF.js, Tesseract, or AWS Textract
  }
  
  async generateQuestions(content: string, options: GenerationOptions): Promise<Question[]> {
    // Use OpenAI GPT-4 or Google Gemini
    const prompt = this.buildPrompt(content, options);
    return await this.aiService.generateQuestions(prompt);
  }
  
  async classifyDifficulty(question: string): Promise<DifficultyLevel> {
    // AI-based difficulty classification
  }
  
  async extractTopics(content: string): Promise<string[]> {
    // Extract key topics and subjects
  }
}
```

### Adaptive Learning Algorithm
```typescript
// Adaptive learning service
class AdaptiveLearningService {
  async getNextQuestion(userId: string, sessionId: string): Promise<Question> {
    const userProgress = await this.getUserProgress(userId);
    const weakAreas = await this.getWeakAreas(userId);
    
    // Algorithm to select optimal next question
    return await this.selectOptimalQuestion(userProgress, weakAreas);
  }
  
  async updateLearningModel(userId: string, answer: UserAnswer): Promise<void> {
    // Update user's learning model based on performance
    await this.updateMasteryLevel(userId, answer);
    await this.adjustDifficultyPreference(userId, answer);
  }
}
```

## 📊 Analytics & Recommendations Engine

### Performance Analytics
```typescript
class AnalyticsService {
  async getPerformanceTrends(userId: string, timeRange: string): Promise<PerformanceData[]> {
    // Query user_answers and test_sessions for trends
  }
  
  async getSubjectAnalytics(userId: string): Promise<SubjectProgress[]> {
    // Calculate subject-wise performance
  }
  
  async getWeakAreas(userId: string): Promise<WeakArea[]> {
    // Identify topics with low accuracy
  }
  
  async generateRecommendations(userId: string): Promise<StudyRecommendation[]> {
    // AI-powered study recommendations
  }
}
```

### Real-time Analytics
```typescript
// Using Redis for real-time data
class RealTimeAnalytics {
  async trackEvent(userId: string, event: AnalyticsEvent): Promise<void> {
    // Store in Redis for real-time updates
    await redis.zadd(`user:${userId}:events`, Date.now(), JSON.stringify(event));
  }
  
  async getRealtimeStats(userId: string): Promise<RealtimeStats> {
    // Get current session stats
  }
}
```

## 🔄 Background Jobs

### Job Types
```typescript
// Background job processors
const jobProcessors = {
  'document.process': async (job) => {
    // Extract text and generate questions
    const { documentId } = job.data;
    await documentProcessor.processDocument(documentId);
  },
  
  'analytics.calculate': async (job) => {
    // Calculate daily/weekly analytics
    const { userId, period } = job.data;
    await analyticsService.calculatePeriodStats(userId, period);
  },
  
  'recommendations.generate': async (job) => {
    // Generate personalized recommendations
    const { userId } = job.data;
    await recommendationEngine.generateRecommendations(userId);
  },
  
  'notifications.send': async (job) => {
    // Send study reminders, achievements, etc.
    const { userId, type, data } = job.data;
    await notificationService.send(userId, type, data);
  }
};
```

## 🔐 Security & Performance

### Security Measures
- **Input Validation**: Joi or Zod schemas
- **Rate Limiting**: Express-rate-limit
- **File Upload Security**: Multer with virus scanning
- **SQL Injection Protection**: Parameterized queries
- **XSS Protection**: Helmet.js
- **CORS Configuration**: Specific origins only

### Performance Optimizations
- **Database Indexing**: Key fields indexed
- **Caching Strategy**: Redis for frequent queries
- **Pagination**: Cursor-based pagination
- **File Storage**: CDN for static assets
- **API Response Compression**: Gzip compression

### Monitoring & Logging
```typescript
// Error tracking and logging
import winston from 'winston';
import Sentry from '@sentry/node';

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});

// Performance monitoring
app.use(Sentry.Handlers.requestHandler());
app.use(Sentry.Handlers.tracingHandler());
```

## 🚀 Deployment Strategy

### Infrastructure
- **Container**: Docker with multi-stage builds
- **Orchestration**: Docker Compose or Kubernetes
- **CI/CD**: GitHub Actions
- **Database**: Managed PostgreSQL (AWS RDS/Railway/Supabase)
- **File Storage**: AWS S3 or Cloudinary
- **Hosting**: Railway, Render, or AWS ECS

### Environment Configuration
```typescript
// Environment variables
interface Config {
  PORT: number;
  DATABASE_URL: string;
  REDIS_URL: string;
  CLERK_SECRET_KEY: string;
  OPENAI_API_KEY: string;
  AWS_S3_BUCKET: string;
  JWT_SECRET: string;
  SENTRY_DSN: string;
}
```

## 📈 Scalability Considerations

### Database Scaling
- **Read Replicas**: For analytics queries
- **Connection Pooling**: PgBouncer
- **Query Optimization**: EXPLAIN ANALYZE for slow queries
- **Partitioning**: Large tables by date/user

### Application Scaling
- **Horizontal Scaling**: Load balancer + multiple instances
- **Microservices**: Separate services for AI, analytics, etc.
- **Event-Driven Architecture**: Message queues for async processing
- **CDN**: Static asset delivery

### Cost Optimization
- **AI API Usage**: Batch requests, caching responses
- **Database Queries**: Optimize N+1 queries
- **File Storage**: Lifecycle policies for old files
- **Background Jobs**: Queue optimization

## 🎯 Implementation Priority

### Phase 1 (MVP)
1. User authentication (Clerk integration)
2. Document upload and basic text extraction
3. Simple MCQ generation using OpenAI
4. Basic practice mode
5. Simple analytics dashboard

### Phase 2 (Enhanced Features)
1. Advanced document processing (PDF, images)
2. YouTube video processing
3. Adaptive learning algorithm
4. Detailed analytics and recommendations
5. Performance optimization

### Phase 3 (Advanced)
1. Real-time collaboration
2. Advanced AI features
3. Mobile app support
4. Enterprise features
5. Advanced analytics and ML models

This architecture provides a solid foundation for your MOIT Exam Genius application with room for future scaling and feature additions.
