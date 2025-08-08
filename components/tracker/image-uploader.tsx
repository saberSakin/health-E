"use client";

import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ImageUploaderProps {
  onImageUploaded: (base64: string | null) => void;
  uploadedImage: string | null;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ 
  onImageUploaded,
  uploadedImage
}) => {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    
    if (file) {
      const reader = new FileReader();
      
      reader.onload = (event) => {
        if (event.target?.result) {
          onImageUploaded(event.target.result as string);
        }
      };
      
      reader.readAsDataURL(file);
    }
  }, [onImageUploaded]);
  
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp']
    },
    maxSize: 5 * 1024 * 1024, // 5MB
    maxFiles: 1,
  });
  
  const handleRemoveImage = () => {
    onImageUploaded(null);
  };
  
  return (
    <div className="w-full">
      {!uploadedImage ? (
        <div 
          {...getRootProps()} 
          className={cn(
            "border-2 border-dashed border-border rounded-lg p-6 text-center cursor-pointer transition-colors",
            isDragActive ? "bg-primary/10 border-primary" : "hover:bg-secondary/50"
          )}
        >
          <input {...getInputProps()} />
          <div className="flex flex-col items-center justify-center gap-2">
            <Upload className="h-10 w-10 text-muted-foreground mb-2" />
            
            <p className="text-sm font-medium">
              {isDragActive 
                ? "Drop the image here" 
                : "Drag & drop a food image or click to browse"
              }
            </p>
            <p className="text-xs text-muted-foreground">
              JPG, PNG up to 5MB
            </p>
          </div>
        </div>
      ) : (
        <div className="relative">
          <img 
            src={uploadedImage}
            alt="Food preview" 
            className="w-full h-60 object-cover rounded-lg"
          />
          <button
            onClick={handleRemoveImage}
            className="absolute top-2 right-2 p-1 bg-background/80 hover:bg-background rounded-full"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
};