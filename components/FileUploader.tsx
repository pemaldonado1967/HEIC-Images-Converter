
import React, { useRef, useState, useCallback } from 'react';
import { UploadIcon } from './Icons';

interface FileUploaderProps {
    onFilesSelected: (files: File[]) => void;
    disabled: boolean;
}

export const FileUploader: React.FC<FileUploaderProps> = ({ onFilesSelected, disabled }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [isDragging, setIsDragging] = useState(false);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const files = event.target.files;
        if (files && files.length > 0) {
            onFilesSelected(Array.from(files));
        }
        // Reset the input value to allow selecting the same file again
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleDrop = useCallback((event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        event.stopPropagation();
        setIsDragging(false);
        if (disabled) return;
        
        const files = event.dataTransfer.files;
        if (files && files.length > 0) {
            onFilesSelected(Array.from(files));
        }
    }, [disabled, onFilesSelected]);

    const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        event.stopPropagation();
    };
    
    const handleDragEnter = (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        event.stopPropagation();
        if(!disabled) setIsDragging(true);
    };
    
    const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        event.stopPropagation();
        setIsDragging(false);
    };

    const handleClick = () => {
        if (!disabled) {
            fileInputRef.current?.click();
        }
    };

    return (
        <div
            onClick={handleClick}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            className={`flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-lg transition-colors duration-300 ease-in-out cursor-pointer
                ${disabled ? 'cursor-not-allowed bg-slate-800' : 'hover:border-indigo-500 hover:bg-slate-700/50'}
                ${isDragging ? 'border-indigo-500 bg-slate-700/50' : 'border-slate-600'}
            `}
        >
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
                multiple
                accept=".heic,.heif"
                disabled={disabled}
            />
            <div className="flex flex-col items-center gap-4 text-slate-400">
                <UploadIcon />
                <p className="text-lg font-semibold text-slate-300">Drag & drop files here</p>
                <p>or</p>
                <p className="px-4 py-2 bg-slate-700 rounded-md text-slate-200">Click to browse files</p>
                <p className="text-sm mt-2">Supports .HEIC and .HEIF formats</p>
            </div>
        </div>
    );
};
