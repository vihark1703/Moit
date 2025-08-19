# Upload Page - Comprehensive Documentation

## Overview
The Upload page is a key component of the MOIT Exam Genius application that handles document and media upload functionality. It provides a user-friendly interface for uploading study materials through multiple methods including drag-and-drop, file selection, and YouTube URL processing, with comprehensive mobile optimization.

## File Location
`src/pages/Upload.tsx` (425 lines of code)

## Architecture & Design Patterns

### Component Structure
- **Main Component**: Upload (React functional component)
- **State Management**: Multiple useState hooks for upload state management
- **Event Handling**: useCallback for optimized drag-and-drop functionality
- **Navigation**: React Router for seamless page transitions
- **UI Framework**: shadcn/ui components with Tailwind CSS
- **Mobile Integration**: Custom MobileUploadOptions component

### Mobile-First Design
- Hidden sidebar on mobile devices (lg:hidden)
- Mobile header with back navigation and branding
- Responsive grid layouts (grid-cols-1 xl:grid-cols-2)
- Touch-optimized file upload interface
- Mobile-specific upload options component
- PWA-style mobile interactions

## Core Interfaces & Types

### UploadedFile Interface
```typescript
interface UploadedFile {
  id: string;                           // Unique identifier (random string)
  name: string;                         // Original filename
  type: string;                         // MIME type (e.g., 'application/pdf')
  size: number;                         // File size in bytes
  status: 'uploading' | 'completed' | 'error';  // Upload state
  progress: number;                     // Upload progress (0-100)
}
```

## State Management

### Primary State Variables

#### File Management State
- `uploadedFiles`: UploadedFile[] - Array of uploaded files with metadata
- `isDragging`: boolean - Drag-and-drop visual feedback state
- `isProcessing`: boolean - YouTube URL processing state

#### YouTube Integration State
- `youtubeUrl`: string - YouTube URL input value

#### Navigation State
- `navigate`: useNavigate hook for React Router navigation

## Core Functionality

### File Upload System

#### Drag-and-Drop Implementation
```typescript
const handleDragOver = useCallback((e: React.DragEvent) => {
  e.preventDefault();
  setIsDragging(true);
}, []);

const handleDragLeave = useCallback((e: React.DragEvent) => {
  e.preventDefault();
  setIsDragging(false);
}, []);

const handleDrop = useCallback((e: React.DragEvent) => {
  e.preventDefault();
  setIsDragging(false);
  
  const files = Array.from(e.dataTransfer.files);
  handleFiles(files);
}, []);
```

#### File Selection Handler
```typescript
const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
  if (e.target.files) {
    const files = Array.from(e.target.files);
    handleFiles(files);
  }
};
```

#### File Processing Logic
```typescript
const handleFiles = (files: File[]) => {
  files.forEach((file) => {
    const newFile: UploadedFile = {
      id: Math.random().toString(36).substr(2, 9),
      name: file.name,
      type: file.type,
      size: file.size,
      status: 'uploading',
      progress: 0
    };

    setUploadedFiles(prev => [...prev, newFile]);

    // Simulate upload progress with 200ms intervals
    const interval = setInterval(() => {
      setUploadedFiles(prev => 
        prev.map(f => 
          f.id === newFile.id 
            ? { ...f, progress: Math.min(f.progress + 10, 100) }
            : f
        )
      );
    }, 200);

    // Complete upload after 2 seconds
    setTimeout(() => {
      clearInterval(interval);
      setUploadedFiles(prev => 
        prev.map(f => 
          f.id === newFile.id 
            ? { ...f, status: 'completed', progress: 100 }
            : f
        )
      );
    }, 2000);
  });
};
```

### YouTube Integration

#### YouTube URL Processing
```typescript
const handleYouTubeUpload = async () => {
  if (!youtubeUrl) return;
  
  setIsProcessing(true);
  
  // Simulate YouTube processing with 2-second delay
  setTimeout(() => {
    const videoFile: UploadedFile = {
      id: Math.random().toString(36).substr(2, 9),
      name: 'YouTube Video - ' + youtubeUrl.split('v=')[1]?.substr(0, 8) || 'Video',
      type: 'video/youtube',
      size: 0,
      status: 'completed',
      progress: 100
    };
    
    setUploadedFiles(prev => [...prev, videoFile]);
    setYoutubeUrl('');
    setIsProcessing(false);
  }, 2000);
};
```

### Utility Functions

#### File Management
```typescript
const removeFile = (id: string) => {
  setUploadedFiles(prev => prev.filter(f => f.id !== id));
};

const formatFileSize = (bytes: number) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

const getFileIcon = (type: string) => {
  if (type.includes('pdf')) return <FileText className="w-5 h-5 text-red-500" />;
  if (type.includes('video')) return <Video className="w-5 h-5 text-blue-500" />;
  return <FileText className="w-5 h-5 text-gray-500" />;
};
```

#### MCQ Generation
```typescript
const generateMCQs = () => {
  if (uploadedFiles.filter(f => f.status === 'completed').length === 0) {
    alert('Please upload at least one document first.');
    return;
  }
  navigate('/practice');
};
```

## UI Components & Layout Structure

### Mobile Header
```tsx
<div className="lg:hidden bg-card border-b border-border p-4">
  <div className="flex items-center justify-between">
    <div className="flex items-center gap-3">
      <Button variant="ghost" size="sm" onClick={() => navigate('/dashboard')}>
        <ArrowLeft className="w-4 h-4" />
      </Button>
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-md flex items-center justify-center">
          <Brain className="w-4 h-4 text-white" />
        </div>
        <span className="font-bold text-foreground">Upload</span>
      </div>
    </div>
  </div>
</div>
```

### Desktop Sidebar
```tsx
<div className="hidden lg:block fixed inset-y-0 left-0 w-64 bg-sidebar-background border-r border-sidebar-border">
  {/* Branding section */}
  <div className="flex items-center gap-3 p-6 border-b border-sidebar-border">
    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
      <Brain className="w-5 h-5 text-white" />
    </div>
    <div className="flex flex-col">
      <span className="font-bold text-sidebar-foreground">MOIT Exam</span>
      <span className="text-xs text-sidebar-foreground/60">Genius</span>
    </div>
  </div>
  
  {/* Navigation menu */}
  <nav className="p-4 space-y-2">
    {/* Navigation buttons for Dashboard, Upload, Practice */}
  </nav>
</div>
```

### Main Content Layout

#### Page Header
```tsx
<div className="mb-6 lg:mb-8">
  <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">Upload Documents</h1>
  <p className="text-sm sm:text-base text-muted-foreground">Upload your study materials to generate practice questions</p>
</div>
```

#### Mobile Upload Options Integration
```tsx
<div className="mb-6">
  <MobileUploadOptions 
    onFileSelect={(fileList) => handleFiles(Array.from(fileList))}
  />
</div>
```

#### Responsive Grid Layout
```tsx
<div className="grid grid-cols-1 xl:grid-cols-2 gap-6 lg:gap-8">
  {/* Left Column: Upload Section */}
  <div className="space-y-4 sm:space-y-6">
    {/* File Upload Card */}
    {/* YouTube URL Card */}
  </div>
  
  {/* Right Column: Uploaded Files */}
  <div>
    {/* Uploaded Files Management */}
    {/* Generate MCQs Button */}
  </div>
</div>
```

## Upload Interface Components

### 1. File Upload Card
```tsx
<Card>
  <CardHeader className="pb-3 sm:pb-4">
    <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
      <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
      Document Upload
    </CardTitle>
    <CardDescription className="text-sm">
      Upload PDF, DOC, PPT, or other document formats
    </CardDescription>
  </CardHeader>
  <CardContent>
    {/* Drag-and-drop zone with visual feedback */}
    <div className={`border-2 border-dashed rounded-lg p-6 sm:p-8 text-center transition-colors file-upload-zone ${
      isDragging 
        ? 'border-primary bg-primary/10 dragover' 
        : 'border-border hover:border-primary/50'
    }`}>
      {/* Upload icon, text, and file input */}
    </div>
  </CardContent>
</Card>
```

### 2. YouTube URL Card
```tsx
<Card>
  <CardHeader className="pb-3 sm:pb-4">
    <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
      <Video className="w-4 h-4 sm:w-5 sm:h-5" />
      YouTube Video
    </CardTitle>
    <CardDescription className="text-sm">
      Paste a YouTube link to extract content
    </CardDescription>
  </CardHeader>
  <CardContent>
    <div className="flex flex-col sm:flex-row gap-2 sm:gap-2">
      <Input
        placeholder="https://www.youtube.com/watch?v=..."
        value={youtubeUrl}
        onChange={(e) => setYoutubeUrl(e.target.value)}
        className="flex-1 text-sm mobile-url-input"
      />
      <Button 
        onClick={handleYouTubeUpload}
        disabled={!youtubeUrl || isProcessing}
        className="w-full sm:w-auto"
        size="sm"
      >
        {/* Processing spinner or link icon */}
      </Button>
    </div>
  </CardContent>
</Card>
```

### 3. Uploaded Files Management
```tsx
<Card>
  <CardHeader className="pb-3 sm:pb-4">
    <CardTitle className="text-lg sm:text-xl">Uploaded Files ({uploadedFiles.length})</CardTitle>
    <CardDescription className="text-sm">
      Manage your uploaded documents
    </CardDescription>
  </CardHeader>
  <CardContent>
    {uploadedFiles.length === 0 ? (
      /* Empty state with icon and message */
    ) : (
      <div className="space-y-2 sm:space-y-3">
        {uploadedFiles.map((file) => (
          <div key={file.id} className="flex items-center gap-2 sm:gap-3 p-3 rounded-lg border bg-card mobile-file-item">
            {/* File icon, name, status, progress, remove button */}
          </div>
        ))}
      </div>
    )}
  </CardContent>
</Card>
```

### 4. Generate MCQs Button
```tsx
{uploadedFiles.filter(f => f.status === 'completed').length > 0 && (
  <Card className="mt-4 sm:mt-6">
    <CardContent className="p-4 sm:p-6">
      <div className="text-center">
        <Brain className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3 sm:mb-4 text-primary" />
        <h3 className="text-base sm:text-lg font-semibold mb-2">Ready to Generate Questions!</h3>
        <p className="text-sm sm:text-base text-muted-foreground mb-3 sm:mb-4">
          {uploadedFiles.filter(f => f.status === 'completed').length} document(s) uploaded successfully
        </p>
        <Button onClick={generateMCQs} className="w-full" size="sm">
          <Brain className="w-4 h-4 mr-2" />
          Generate MCQs & Start Practice
        </Button>
      </div>
    </CardContent>
  </Card>
)}
```

### 5. Mobile Quick Actions
```tsx
<div className="lg:hidden mt-6">
  <Card>
    <CardHeader className="pb-3">
      <CardTitle className="text-lg">Quick Actions</CardTitle>
    </CardHeader>
    <CardContent>
      <div className="grid grid-cols-2 gap-3">
        <Button variant="outline" onClick={() => navigate('/practice')} className="h-auto p-4 flex flex-col items-center gap-2">
          <Play className="w-5 h-5" />
          <span className="text-sm">Practice</span>
        </Button>
        <Button variant="outline" onClick={() => navigate('/dashboard')} className="h-auto p-4 flex flex-col items-center gap-2">
          <ArrowLeft className="w-5 h-5" />
          <span className="text-sm">Dashboard</span>
        </Button>
      </div>
    </CardContent>
  </Card>
</div>
```

## Mobile Responsiveness Features

### MobileUploadOptions Component Integration
- **Location**: `src/components/upload/MobileUploadOptions.tsx`
- **Purpose**: Mobile-specific upload interface with large touch targets
- **Features**:
  - Document upload button (PDF, DOC, PPT, TXT)
  - Camera capture button (image/*)
  - Video recording button (video/*)
  - Touch-friendly 16px height buttons
  - Only visible on mobile (lg:hidden)

### Responsive Design Patterns
- **Grid Layouts**: `grid-cols-1 xl:grid-cols-2` for adaptive columns
- **Text Scaling**: `text-sm sm:text-base` responsive font sizes
- **Spacing**: `p-4 sm:p-6 lg:p-8` progressive spacing
- **Buttons**: `w-full sm:w-auto` mobile-first button sizing
- **Gaps**: `gap-2 sm:gap-3` responsive element spacing

### Mobile CSS Classes
- `mobile-page-content`: Bottom padding for mobile navigation
- `file-upload-zone`: Touch-optimized upload area with hover states
- `mobile-url-input`: 16px font size to prevent iOS zoom
- `mobile-file-item`: Enhanced mobile file list items with transitions

## File Type Support

### Supported Formats
- **Documents**: PDF (.pdf), Word (.doc, .docx), PowerPoint (.ppt, .pptx), Text (.txt)
- **Videos**: YouTube URLs, general video files
- **Images**: Through mobile camera capture
- **Size Limit**: 10MB per file (configurable)

### File Type Detection
```typescript
const getFileIcon = (type: string) => {
  if (type.includes('pdf')) return <FileText className="w-5 h-5 text-red-500" />;
  if (type.includes('video')) return <Video className="w-5 h-5 text-blue-500" />;
  return <FileText className="w-5 h-5 text-gray-500" />;
};
```

## Upload Progress & Status Management

### Upload States
1. **uploading**: Progress animation with spinner and percentage
2. **completed**: Success icon and full progress bar
3. **error**: Error icon and error styling (implementation ready)

### Progress Visualization
```tsx
{file.status === 'uploading' && (
  <div className="w-full bg-secondary rounded-full h-1 mt-2">
    <div 
      className="bg-primary h-1 rounded-full transition-all"
      style={{ width: `${file.progress}%` }}
    />
  </div>
)}
```

### Status Badges
```tsx
<Badge 
  variant={file.status === 'completed' ? 'default' : 'secondary'}
  className="text-xs self-start"
>
  {file.status === 'uploading' && <Loader2 className="w-3 h-3 mr-1 animate-spin" />}
  {file.status === 'completed' && <CheckCircle className="w-3 h-3 mr-1" />}
  {file.status === 'error' && <AlertCircle className="w-3 h-3 mr-1" />}
  {file.status}
</Badge>
```

## Navigation & Integration Points

### React Router Integration
- Dashboard navigation: `navigate('/dashboard')`
- Practice page navigation: `navigate('/practice')`
- Back button functionality for mobile header

### Component Dependencies
- **UI Components**: shadcn/ui (Card, Button, Input, Badge)
- **Icons**: Lucide React (Upload, FileText, Video, etc.)
- **Mobile Component**: Custom MobileUploadOptions
- **Styling**: Tailwind CSS with custom mobile classes

### State Flow
1. **File Selection** → File processing → Upload simulation → Status updates
2. **YouTube URL** → URL validation → Processing simulation → File creation
3. **MCQ Generation** → Validation → Navigation to Practice page

## User Experience Flow

### Upload Process
1. **Entry**: User navigates to Upload page
2. **Selection**: Choose files via drag-drop, file picker, or mobile options
3. **Upload**: Files process with visual progress feedback
4. **Review**: User can see uploaded files and remove if needed
5. **Generate**: Click "Generate MCQs" to proceed to practice
6. **Navigation**: Quick actions for mobile users

### Error Handling
- Empty file validation before MCQ generation
- File size limit messaging (10MB each)
- Processing state management for YouTube URLs
- Visual feedback for all user actions

## Performance Considerations

### State Optimization
- useCallback for drag-and-drop handlers to prevent re-renders
- Efficient file processing with proper state updates
- Memory management with timer cleanup

### Mobile Performance
- Touch-optimized interactions with proper touch-action
- Responsive images and icons
- Efficient CSS classes for mobile layouts
- Minimal re-renders through proper state structure

## Future Enhancement Opportunities

### Functionality Extensions
- Real backend integration for file uploads
- Cloud storage integration (AWS S3, Google Drive)
- File preview functionality
- Batch file operations
- Upload queue management
- Resume interrupted uploads

### UI/UX Improvements
- Drag-and-drop visual enhancements
- File type validation with user feedback
- Upload progress notifications
- Bulk file removal
- Advanced YouTube URL validation
- OCR integration for image files

### Mobile Features
- Camera integration for direct photo upload
- Voice recording capabilities
- Offline upload queue
- Push notifications for upload status
- Progressive web app features

## Security Considerations

### File Validation
- File type restrictions via accept attribute
- Size limitations (10MB per file)
- Malware scanning (future implementation)
- Content validation before processing

### Data Handling
- Secure file storage
- User authentication for uploads
- File access permissions
- Data encryption for sensitive documents

## Usage Patterns

### Typical User Flow
1. **Desktop**: Drag-and-drop files or use file picker
2. **Mobile**: Use mobile upload options for camera/file selection
3. **YouTube**: Paste educational video URLs for content extraction
4. **Review**: Check uploaded files and status
5. **Generate**: Create MCQs and proceed to practice

### Best Practices
- Upload multiple related documents for comprehensive MCQ generation
- Use descriptive YouTube URLs for better content extraction
- Review uploaded files before generating questions
- Utilize mobile quick actions for efficient navigation

This comprehensive documentation provides complete details about the Upload page implementation, mobile responsiveness, state management, UI components, and integration patterns for use in future development and prompting operations.
