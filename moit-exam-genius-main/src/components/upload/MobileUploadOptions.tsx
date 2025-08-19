import React from 'react';
import { Camera, FileText, Video } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface MobileUploadOptionsProps {
  onFileSelect: (files: FileList) => void;
  onCameraCapture?: () => void;
}

const MobileUploadOptions: React.FC<MobileUploadOptionsProps> = ({ 
  onFileSelect, 
  onCameraCapture 
}) => {
  const handleFileInput = (accept: string) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = accept;
    input.multiple = true;
    input.onchange = (e) => {
      const target = e.target as HTMLInputElement;
      if (target.files) {
        onFileSelect(target.files);
      }
    };
    input.click();
  };

  return (
    <div className="lg:hidden">
      <Card>
        <CardContent className="p-4">
          <div className="grid grid-cols-1 gap-3">
            <Button
              variant="outline"
              onClick={() => handleFileInput('.pdf,.doc,.docx,.ppt,.pptx,.txt')}
              className="h-16 flex flex-col items-center justify-center gap-2"
            >
              <FileText className="w-6 h-6" />
              <span className="text-sm">Upload Documents</span>
            </Button>
            
            <Button
              variant="outline"
              onClick={() => handleFileInput('image/*')}
              className="h-16 flex flex-col items-center justify-center gap-2"
            >
              <Camera className="w-6 h-6" />
              <span className="text-sm">Take Photo</span>
            </Button>
            
            <Button
              variant="outline"
              onClick={() => handleFileInput('video/*')}
              className="h-16 flex flex-col items-center justify-center gap-2"
            >
              <Video className="w-6 h-6" />
              <span className="text-sm">Record Video</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MobileUploadOptions;
