# MOIT Exam Genius - API Documentation

## 📋 Table of Contents
- [Overview](#overview)
- [Authentication](#authentication)
- [Base URL](#base-url)
- [Error Handling](#error-handling)
- [Rate Limiting](#rate-limiting)
- [API Endpoints](#api-endpoints)

## 🔍 Overview

The MOIT Exam Genius API provides programmatic access to all platform features including document processing, question generation, practice sessions, and analytics. The API follows REST principles and returns JSON responses.

### API Version
Current version: `v1`

### Content-Type
All API requests must include the header:
```
Content-Type: application/json
```

## 🔐 Authentication

The API uses Clerk for authentication with JWT tokens. All protected endpoints require a valid JWT token in the Authorization header.

### Headers
```http
Authorization: Bearer <your-jwt-token>
Content-Type: application/json
```

### Webhook Authentication
For Clerk webhooks, use the webhook secret for verification:
```http
svix-id: <message-id>
svix-timestamp: <timestamp>
svix-signature: <signature>
```

## 🌐 Base URL

### Development
```
http://localhost:3000/api
```

### Production
```
https://your-domain.com/api
```

## ❌ Error Handling

### Standard Error Response
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable error message",
    "details": "Additional error information"
  }
}
```

### HTTP Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `429` - Rate Limited
- `500` - Internal Server Error

## 🚦 Rate Limiting

- **Free Tier**: 100 requests per minute
- **Premium Tier**: 1000 requests per minute
- **Enterprise**: Unlimited

Rate limit headers:
```http
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1640995200
```

## 🚀 API Endpoints

### Authentication & Users

#### Get User Profile
```http
GET /api/users/profile
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "clerkId": "clerk_user_id",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "subscriptionTier": "free",
    "createdAt": "2025-01-01T00:00:00Z"
  }
}
```

#### Update User Profile
```http
PUT /api/users/profile
```

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe"
}
```

#### Clerk Webhook
```http
POST /api/auth/webhook
```

**Request Body:**
```json
{
  "type": "user.created",
  "data": {
    "id": "user_id",
    "email_addresses": [
      {
        "email_address": "user@example.com"
      }
    ],
    "first_name": "John",
    "last_name": "Doe"
  }
}
```

### Document Management

#### Upload Document
```http
POST /api/documents
```

**Request (multipart/form-data):**
```
file: <file-data>
title: "Document Title"
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "title": "Document Title",
    "fileUrl": "https://storage.com/file.pdf",
    "fileType": "application/pdf",
    "fileSize": 1024000,
    "contentExtracted": false,
    "createdAt": "2025-01-01T00:00:00Z"
  }
}
```

#### List Documents
```http
GET /api/documents?page=1&limit=20&search=query
```

**Response:**
```json
{
  "success": true,
  "data": {
    "documents": [
      {
        "id": "uuid",
        "title": "Document Title",
        "fileType": "application/pdf",
        "fileSize": 1024000,
        "contentExtracted": true,
        "createdAt": "2025-01-01T00:00:00Z"
      }
    ],
    "pagination": {
      "total": 100,
      "page": 1,
      "limit": 20,
      "totalPages": 5
    }
  }
}
```

#### Get Document Details
```http
GET /api/documents/:id
```

#### Delete Document
```http
DELETE /api/documents/:id
```

#### Process YouTube URL
```http
POST /api/documents/youtube
```

**Request Body:**
```json
{
  "url": "https://www.youtube.com/watch?v=example",
  "title": "Optional custom title"
}
```

### Question Generation

#### Generate Questions
```http
POST /api/questions/generate
```

**Request Body:**
```json
{
  "documentId": "uuid",
  "count": 10,
  "difficulty": "medium",
  "questionTypes": ["multiple_choice"],
  "subjects": ["mathematics", "physics"]
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "jobId": "uuid",
    "status": "processing",
    "estimatedTime": 120
  }
}
```

#### List Questions
```http
GET /api/questions?documentId=uuid&difficulty=medium&subject=physics
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "questionText": "What is the speed of light?",
      "options": [
        "299,792,458 m/s",
        "300,000,000 m/s",
        "299,792,459 m/s",
        "298,000,000 m/s"
      ],
      "correctAnswer": 0,
      "explanation": "The speed of light in vacuum is exactly 299,792,458 meters per second.",
      "difficulty": "medium",
      "topic": "Physics Constants",
      "subject": "Physics",
      "bloomTaxonomy": "remember"
    }
  ]
}
```

#### Get Question Details
```http
GET /api/questions/:id
```

#### Update Question
```http
PUT /api/questions/:id
```

**Request Body:**
```json
{
  "questionText": "Updated question text",
  "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
  "correctAnswer": 1,
  "explanation": "Updated explanation"
}
```

#### Delete Question
```http
DELETE /api/questions/:id
```

### Practice & Testing

#### Create Test Session
```http
POST /api/sessions
```

**Request Body:**
```json
{
  "title": "Physics Practice Test",
  "questionIds": ["uuid1", "uuid2", "uuid3"],
  "settings": {
    "timeLimit": 1800,
    "shuffleQuestions": true,
    "shuffleOptions": true,
    "showExplanations": true
  }
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "title": "Physics Practice Test",
    "status": "active",
    "startedAt": "2025-01-01T00:00:00Z",
    "settings": {
      "timeLimit": 1800,
      "shuffleQuestions": true
    }
  }
}
```

#### Get Session Details
```http
GET /api/sessions/:id
```

#### Submit Answer
```http
POST /api/sessions/:sessionId/answers
```

**Request Body:**
```json
{
  "questionId": "uuid",
  "answer": 2,
  "timeTaken": 45
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "isCorrect": true,
    "timeRemaining": 1755
  }
}
```

#### Complete Session
```http
POST /api/sessions/:id/complete
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "totalScore": 85,
    "correctAnswers": 17,
    "totalQuestions": 20,
    "timeSpent": 1200,
    "completedAt": "2025-01-01T01:00:00Z"
  }
}
```

#### Get Adaptive Question
```http
GET /api/questions/adaptive?sessionId=uuid&userId=uuid
```

**Response:**
```json
{
  "success": true,
  "data": {
    "question": {
      "id": "uuid",
      "questionText": "What is the derivative of x²?",
      "options": ["2x", "x²", "x", "2x²"],
      "difficulty": "medium",
      "topic": "Calculus"
    },
    "reasoning": "Selected based on weak area in calculus"
  }
}
```

### Analytics & Progress

#### Get Overview Analytics
```http
GET /api/analytics/overview?timeRange=month
```

**Response:**
```json
{
  "success": true,
  "data": {
    "totalTests": 25,
    "totalQuestionsAnswered": 500,
    "averageScore": 87.5,
    "totalStudyTime": 1440,
    "studyStreak": 7,
    "weeklyImprovement": 8.5
  }
}
```

#### Get Performance Trends
```http
GET /api/analytics/performance?timeRange=month&subject=physics
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "date": "2025-01-01",
      "score": 85,
      "questionsAnswered": 20,
      "timeSpent": 30,
      "subject": "Physics"
    }
  ]
}
```

#### Get Subject Analytics
```http
GET /api/analytics/subjects
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "subject": "Physics",
      "totalQuestions": 150,
      "correctAnswers": 128,
      "averageScore": 85.3,
      "timeSpent": 480,
      "improvement": 12,
      "difficulty": "medium"
    }
  ]
}
```

#### Get Weak Areas
```http
GET /api/analytics/weak-areas?limit=5
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "topic": "Calculus - Integration",
      "subject": "Mathematics",
      "accuracy": 65,
      "questionsAttempted": 25,
      "suggestedStudyTime": 120,
      "difficulty": "hard"
    }
  ]
}
```

#### Get Study Recommendations
```http
GET /api/analytics/recommendations
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "type": "Focus Area",
      "title": "Improve Calculus Performance",
      "description": "Your integration accuracy is below 70%. Focus on practice problems.",
      "action": "Start Practice",
      "priority": "high",
      "estimatedTime": "2 hours",
      "metadata": {
        "subject": "Mathematics",
        "topic": "Integration"
      }
    }
  ]
}
```

#### Track Analytics Event
```http
POST /api/analytics/events
```

**Request Body:**
```json
{
  "eventType": "question_answered",
  "eventData": {
    "questionId": "uuid",
    "isCorrect": true,
    "timeTaken": 45,
    "difficulty": "medium"
  },
  "sessionId": "uuid"
}
```

### Study Progress

#### Get Study Progress
```http
GET /api/progress?subject=physics
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "subject": "Physics",
      "topic": "Mechanics",
      "totalQuestions": 50,
      "correctAnswers": 42,
      "totalTimeSpent": 180,
      "masteryLevel": 0.84,
      "lastStudiedAt": "2025-01-01T12:00:00Z"
    }
  ]
}
```

#### Update Progress
```http
POST /api/progress/update
```

**Request Body:**
```json
{
  "subject": "Physics",
  "topic": "Thermodynamics",
  "questionsAnswered": 5,
  "correctAnswers": 4,
  "timeSpent": 25
}
```

## 📱 Webhooks

### Document Processing Complete
```json
{
  "event": "document.processed",
  "data": {
    "documentId": "uuid",
    "status": "completed",
    "questionsGenerated": 25,
    "processingTime": 120
  }
}
```

### Test Session Complete
```json
{
  "event": "session.completed",
  "data": {
    "sessionId": "uuid",
    "userId": "uuid",
    "score": 85,
    "duration": 1800,
    "questionsAnswered": 20
  }
}
```

## 🔧 SDK Examples

### JavaScript/TypeScript
```typescript
import { MoitExamGeniusAPI } from '@moit/exam-genius-sdk';

const api = new MoitExamGeniusAPI({
  baseURL: 'https://api.moitexamgenius.com',
  apiKey: 'your-api-key'
});

// Upload document
const document = await api.documents.upload({
  file: fileData,
  title: 'My Study Material'
});

// Generate questions
const questions = await api.questions.generate({
  documentId: document.id,
  count: 10,
  difficulty: 'medium'
});

// Create practice session
const session = await api.sessions.create({
  questionIds: questions.map(q => q.id),
  settings: { timeLimit: 1800 }
});
```

### Python
```python
from moit_exam_genius import MoitAPI

api = MoitAPI(
    base_url="https://api.moitexamgenius.com",
    api_key="your-api-key"
)

# Upload document
document = api.documents.upload(
    file=file_data,
    title="My Study Material"
)

# Generate questions
questions = api.questions.generate(
    document_id=document["id"],
    count=10,
    difficulty="medium"
)
```

## 📊 Testing

### Postman Collection
Download our Postman collection for easy API testing:
[MOIT Exam Genius API Collection](./postman/moit-api-collection.json)

### Authentication Test
```bash
curl -X GET "https://api.moitexamgenius.com/api/users/profile" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json"
```

## 📝 Changelog

### v1.0.0 (2025-01-01)
- Initial API release
- Document upload and processing
- Question generation
- Practice sessions
- Basic analytics

### v1.1.0 (2025-02-01)
- Added adaptive learning endpoints
- Enhanced analytics
- YouTube integration
- Webhook support

---

For more information, visit our [Developer Portal](https://developers.moitexamgenius.com) or contact our support team at api-support@moitexamgenius.com.