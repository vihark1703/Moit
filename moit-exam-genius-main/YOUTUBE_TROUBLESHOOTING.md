# YouTube Practice Feature Troubleshooting Guide

## Common Issues and Solutions

### 1. Backend Connection Issues

**Error:** "Cannot connect to backend server"
**Solution:**
1. Ensure backend server is running:
   ```bash
   cd backend
   npm install
   node index.js
   ```
2. Check if port 5000 is available
3. Verify backend is accessible at http://localhost:5000

### 2. Gemini API Key Issues

**Error:** "Gemini API key is invalid or not configured"
**Solution:**
1. Get a free API key from: https://makersuite.google.com/app/apikey
2. Create a `.env` file in the backend directory:
   ```
   GEMINI_API_KEY=your_api_key_here
   ```
3. Restart the backend server

### 3. YouTube Video Issues

**Error:** "This video does not have captions/subtitles available"
**Solution:**
- Only videos with enabled captions/subtitles work
- Try a different YouTube video that has captions
- Educational videos typically have better caption availability

**Error:** "Invalid YouTube URL format"
**Solution:**
- Use standard YouTube URLs: `https://www.youtube.com/watch?v=VIDEO_ID`
- Short URLs: `https://youtu.be/VIDEO_ID`
- Ensure the video is public and accessible

### 4. Rate Limiting Issues

**Error:** "API quota exceeded or rate limited"
**Solution:**
- Wait a few minutes and try again
- Consider upgrading your Gemini API plan
- The free tier has usage limits

### 5. Network Issues

**Error:** "Failed to fetch" or CORS errors
**Solution:**
1. Check your internet connection
2. Ensure no firewall is blocking localhost:5000
3. Try refreshing the page
4. Clear browser cache

## Setup Checklist

- [ ] Backend server running on port 5000
- [ ] Gemini API key configured in backend/.env
- [ ] All dependencies installed (`npm install` in backend)
- [ ] YouTube video has captions/subtitles enabled
- [ ] Valid YouTube URL format
- [ ] No firewall blocking localhost connections

## Testing Steps

1. **Test Backend Health:**
   - Visit http://localhost:5000/api/youtube/health
   - Should return: `{"status":"healthy","message":"YouTube API is working!"}`

2. **Test with Sample Video:**
   - Use a popular educational video with captions
   - Example: https://www.youtube.com/watch?v=dQw4w9WgXcQ (Rick Roll - has captions)

3. **Check Browser Console:**
   - Open Developer Tools (F12)
   - Look for any error messages in the Console tab

## Debug Information

If issues persist, check:
- Backend console logs for detailed error messages
- Browser Network tab for failed requests
- Browser Console for JavaScript errors
- Ensure all required npm packages are installed

## Support

If you continue to experience issues:
1. Check the backend console for detailed error logs
2. Verify your Gemini API key is valid and has quota remaining
3. Try with a different YouTube video that definitely has captions
4. Ensure you're using the latest version of the code
