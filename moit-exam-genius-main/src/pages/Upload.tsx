import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import MobileUploadOptions from '@/components/upload/MobileUploadOptions';
import { 
  Upload as UploadIcon, 
  FileText, 
  Video, 
  Link,
  X,
  CheckCircle,
  AlertCircle,
  Brain,
  Loader2,
  ArrowLeft,
  Settings,
  Play
} from 'lucide-react';

interface UploadedFile {
  id: string;
  name: string;
  type: string;
  size: number;
  status: 'uploading' | 'completed' | 'error';
  progress: number;
}

const Upload = () => {
  const navigate = useNavigate();
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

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

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      handleFiles(files);
    }
  };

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

      // Simulate upload progress
      const interval = setInterval(() => {
        setUploadedFiles(prev => 
          prev.map(f => 
            f.id === newFile.id 
              ? { ...f, progress: Math.min(f.progress + 10, 100) }
              : f
          )
        );
      }, 200);

      // Complete upload after simulation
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

  const handleYouTubeUpload = async () => {
    if (!youtubeUrl) return;
    
    setIsProcessing(true);
    
    // Simulate YouTube processing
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

  const generateMCQs = () => {
    if (uploadedFiles.filter(f => f.status === 'completed').length === 0) {
      alert('Please upload at least one document first.');
      return;
    }
    navigate('/practice');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Header */}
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

      {/* Sidebar - Hidden on mobile */}
      <div className="hidden lg:block fixed inset-y-0 left-0 w-64 bg-sidebar-background border-r border-sidebar-border">
        <div className="flex items-center gap-3 p-6 border-b border-sidebar-border">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-sidebar-foreground">MOIT Exam</span>
            <span className="text-xs text-sidebar-foreground/60">Genius</span>
          </div>
        </div>
        
        <nav className="p-4 space-y-2">
          <Button 
            variant="ghost" 
            className="w-full justify-start gap-3 text-sidebar-foreground hover:bg-sidebar-accent"
            onClick={() => navigate('/dashboard')}
          >
            <ArrowLeft className="w-4 h-4" />
            Dashboard
          </Button>
          
          <Button 
            variant="default" 
            className="w-full justify-start gap-3"
          >
            <UploadIcon className="w-4 h-4" />
            Upload
          </Button>
          
          <Button 
            variant="ghost" 
            className="w-full justify-start gap-3 text-sidebar-foreground hover:bg-sidebar-accent"
            onClick={() => navigate('/practice')}
          >
            <Play className="w-4 h-4" />
            Practice
          </Button>
        </nav>
      </div>

      {/* Main Content */}
      <div className="lg:ml-64 p-4 sm:p-6 lg:p-8 mobile-page-content">
        {/* Header */}
        <div className="mb-6 lg:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">Upload Documents</h1>
          <p className="text-sm sm:text-base text-muted-foreground">Upload your study materials to generate practice questions</p>
        </div>

        {/* Mobile Upload Options */}
        <div className="mb-6">
          <MobileUploadOptions 
            onFileSelect={(fileList) => handleFiles(Array.from(fileList))}
          />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 lg:gap-8">
          {/* Upload Section */}
          <div className="space-y-4 sm:space-y-6">
            {/* File Upload */}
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
                <div
                  className={`border-2 border-dashed rounded-lg p-6 sm:p-8 text-center transition-colors file-upload-zone ${
                    isDragging 
                      ? 'border-primary bg-primary/10 dragover' 
                      : 'border-border hover:border-primary/50'
                  }`}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                >
                  <UploadIcon className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3 sm:mb-4 text-muted-foreground" />
                  <h3 className="text-base sm:text-lg font-medium mb-2">Drop files here</h3>
                  <p className="text-sm sm:text-base text-muted-foreground mb-3 sm:mb-4">
                    or tap to browse your files
                  </p>
                  <input
                    type="file"
                    multiple
                    accept=".pdf,.doc,.docx,.ppt,.pptx,.txt"
                    onChange={handleFileSelect}
                    className="hidden"
                    id="file-upload"
                  />
                  <label htmlFor="file-upload">
                    <Button variant="outline" className="cursor-pointer w-full sm:w-auto" size="sm">
                      Choose Files
                    </Button>
                  </label>
                  <p className="text-xs text-muted-foreground mt-2">
                    Supports: PDF, DOC, PPT, TXT (Max 10MB each)
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* YouTube URL */}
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
                    {isProcessing ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Link className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Uploaded Files */}
          <div>
            <Card>
              <CardHeader className="pb-3 sm:pb-4">
                <CardTitle className="text-lg sm:text-xl">Uploaded Files ({uploadedFiles.length})</CardTitle>
                <CardDescription className="text-sm">
                  Manage your uploaded documents
                </CardDescription>
              </CardHeader>
              <CardContent>
                {uploadedFiles.length === 0 ? (
                  <div className="text-center py-6 sm:py-8 text-muted-foreground">
                    <FileText className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3 sm:mb-4 opacity-50" />
                    <p className="text-sm sm:text-base">No files uploaded yet</p>
                  </div>
                ) : (
                  <div className="space-y-2 sm:space-y-3">
                    {uploadedFiles.map((file) => (
                      <div
                        key={file.id}
                        className="flex items-center gap-2 sm:gap-3 p-3 rounded-lg border bg-card mobile-file-item"
                      >
                        <div className="flex-shrink-0">
                          {getFileIcon(file.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{file.name}</p>
                          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 mt-1">
                            <Badge 
                              variant={file.status === 'completed' ? 'default' : 'secondary'}
                              className="text-xs self-start"
                            >
                              {file.status === 'uploading' && <Loader2 className="w-3 h-3 mr-1 animate-spin" />}
                              {file.status === 'completed' && <CheckCircle className="w-3 h-3 mr-1" />}
                              {file.status === 'error' && <AlertCircle className="w-3 h-3 mr-1" />}
                              {file.status}
                            </Badge>
                            {file.size > 0 && (
                              <span className="text-xs text-muted-foreground">
                                {formatFileSize(file.size)}
                              </span>
                            )}
                          </div>
                          {file.status === 'uploading' && (
                            <div className="w-full bg-secondary rounded-full h-1 mt-2">
                              <div 
                                className="bg-primary h-1 rounded-full transition-all"
                                style={{ width: `${file.progress}%` }}
                              />
                            </div>
                          )}
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFile(file.id)}
                          className="flex-shrink-0 p-2"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Generate MCQs Button */}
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
          </div>
        </div>

        {/* Mobile Quick Actions */}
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
      </div>
    </div>
  );
};

export default Upload;
