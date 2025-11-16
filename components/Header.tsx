import React from 'react';
import { CameraIcon } from './Icons';

export const Header: React.FC = () => {
    return (
        <header className="text-center mb-8 md:mb-12">
             <div className="inline-flex items-center justify-center w-16 h-16 mb-4 bg-indigo-600 rounded-full shadow-lg shadow-indigo-600/40">
                <CameraIcon />
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">
                HEIC Image Converter
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-400">
                Instantly convert your HEIC and HEIF images to JPEG, PNG, WEBP, BMP, or TIFF format right in your browser.
            </p>
        </header>
    );
};