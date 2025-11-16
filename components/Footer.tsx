
import React from 'react';

export const Footer: React.FC = () => {
    return (
        <footer className="w-full max-w-4xl mx-auto text-center py-6 mt-8">
            <p className="text-slate-500 text-sm">
                &copy; {new Date().getFullYear()} HEIC Converter. All conversions are processed locally in your browser. No files are uploaded.
            </p>
        </footer>
    );
};
