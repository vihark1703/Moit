import { extractVideoId, getYouTubeTranscript } from '../../services/youtubeService';

describe('YouTube Service', () => {
  describe('extractVideoId', () => {
    it('should extract video ID from standard YouTube URL', () => {
      const url = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ';
      const videoId = extractVideoId(url);
      expect(videoId).toBe('dQw4w9WgXcQ');
    });

    it('should extract video ID from youtu.be URL', () => {
      const url = 'https://youtu.be/dQw4w9WgXcQ';
      const videoId = extractVideoId(url);
      expect(videoId).toBe('dQw4w9WgXcQ');
    });

    it('should extract video ID from embed URL', () => {
      const url = 'https://www.youtube.com/embed/dQw4w9WgXcQ';
      const videoId = extractVideoId(url);
      expect(videoId).toBe('dQw4w9WgXcQ');
    });

    it('should return null for invalid URL', () => {
      const url = 'https://example.com/invalid';
      const videoId = extractVideoId(url);
      expect(videoId).toBeNull();
    });
  });

  describe('getYouTubeTranscript', () => {
    it('should handle invalid YouTube URL', async () => {
      const url = 'https://example.com/invalid';
      await expect(getYouTubeTranscript(url)).rejects.toThrow('Invalid YouTube URL');
    });
  });
});
