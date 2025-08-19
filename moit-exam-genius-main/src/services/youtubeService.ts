// API base URL for backend
const API_BASE_URL = 'http://localhost:5000/api';

/**
 * Check if backend is accessible
 */
export const checkBackendHealth = async (): Promise<boolean> => {
  try {
    const response = await fetch(`${API_BASE_URL}/youtube/health`);
    const data = await response.json();
    return response.ok && data.status === 'healthy';
  } catch (error) {
    return false;
  }
};

export interface YouTubeQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  topic: string;
  timestamp?: string;
}

export interface YouTubeFlashCard {
  id: number;
  front: string;
  back: string;
  difficulty: 'easy' | 'medium' | 'hard';
  topic: string;
  explanation?: string;
  timestamp?: string;
}

/**
 * Extract video ID from YouTube URL
 */
export const extractVideoId = (url: string): string | null => {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
    /youtube\.com\/v\/([^&\n?#]+)/,
    /youtube\.com\/user\/[^\/]+#\/c\/[^\/]+\/([^&\n?#]+)/,
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) {
      return match[1];
    }
  }

  return null;
};

/**
 * Get YouTube video transcript (now via backend API)
 */
export const getYouTubeTranscript = async (videoUrl: string): Promise<string> => {
  try {
    const response = await fetch(`${API_BASE_URL}/youtube/validate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ videoUrl }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Failed to fetch transcript');
    }

    return 'Transcript validation successful'; // We don't actually need the transcript in frontend
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Failed to fetch transcript: ${error.message}`);
    }
    throw new Error('Failed to fetch transcript from YouTube video');
  }
};

/**
 * Generate MCQ questions using backend API
 */
export const generateQuestionsWithGemini = async (
  videoUrl: string,
  questionCount: number = 10,
  difficulty: 'easy' | 'medium' | 'hard' | 'mixed' = 'mixed'
): Promise<YouTubeQuestion[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/youtube/questions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ 
        videoUrl, 
        questionCount, 
        difficulty 
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Failed to generate questions');
    }

    if (!data.questions || !Array.isArray(data.questions)) {
      throw new Error('Invalid questions format from server');
    }

    return data.questions;
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Failed to generate questions: ${error.message}`);
    }
    throw new Error('Failed to generate questions with AI');
  }
};

/**
 * Generate flashcards using backend API
 */
export const generateFlashcardsWithGemini = async (
  videoUrl: string,
  cardCount: number = 10,
  difficulty: 'easy' | 'medium' | 'hard' | 'mixed' = 'mixed'
): Promise<YouTubeFlashCard[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/youtube/flashcards`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ 
        videoUrl, 
        cardCount, 
        difficulty 
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Failed to generate flashcards');
    }

    if (!data.flashcards || !Array.isArray(data.flashcards)) {
      throw new Error('Invalid flashcards format from server');
    }

    return data.flashcards;
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Failed to generate flashcards: ${error.message}`);
    }
    throw new Error('Failed to generate flashcards with AI');
  }
};

/**
 * Get video information from YouTube URL via backend API
 */
export const getVideoInfo = async (videoUrl: string): Promise<{ title: string; videoId: string }> => {
  try {
    const response = await fetch(`${API_BASE_URL}/youtube/validate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ videoUrl }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Failed to get video information');
    }

    return data.videoInfo;
  } catch (error) {
    // Check if it's a connection error
    if (error instanceof TypeError && error.message.includes('Failed to fetch')) {
      throw new Error('Service temporarily unavailable. Please try again later.');
    }
    
    if (error instanceof Error) {
      throw new Error(`Failed to get video information: ${error.message}`);
    }
    throw new Error('Failed to get video information');
  }
};

/**
 * Get transcript from YouTube URL
 */
export const getTranscript = async (videoUrl: string): Promise<{ transcript: string; videoInfo: { title: string; videoId: string } }> => {
  try {
    const response = await fetch(`${API_BASE_URL}/youtube/transcript`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ videoUrl }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Failed to get transcript');
    }

    return {
      transcript: data.transcript,
      videoInfo: data.videoInfo
    };
  } catch (error) {
    // Check if it's a connection error
    if (error instanceof TypeError && error.message.includes('Failed to fetch')) {
      throw new Error('Service temporarily unavailable. Please try again later.');
    }
    
    if (error instanceof Error) {
      throw new Error(`Failed to get transcript: ${error.message}`);
    }
    throw new Error('Failed to get transcript');
  }
};
