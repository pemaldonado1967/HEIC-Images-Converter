
import React from 'react';
import type { FileItem } from '../types';
import { ConversionStatus } from '../types';
import { CheckCircleIcon, DownloadIcon, ErrorIcon, LoadingSpinner, ClockIcon } from './Icons';

interface FileListProps {
    items: FileItem[];
}

const FileItemRow: React.FC<{ item: FileItem }> = ({ item }) => {
    const handleDownload = () => {
        if (item.convertedFile) {
            const link = document.createElement('a');
            link.href = item.convertedFile.url;
            link.download = item.convertedFile.name;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    };

    const renderStatus = () => {
        switch (item.status) {
            case ConversionStatus.PENDING:
                return <div className="flex items-center gap-2 text-slate-400"><ClockIcon /> Pending</div>;
            case ConversionStatus.CONVERTING:
                return <div className="flex items-center gap-2 text-blue-400"><LoadingSpinner /> Converting...</div>;
            case ConversionStatus.SUCCESS:
                return <div className="flex items-center gap-2 text-green-400"><CheckCircleIcon /> Success</div>;
            case ConversionStatus.ERROR:
                return <div className="flex items-center gap-2 text-red-400"><ErrorIcon /> Error</div>;
            default:
                return null;
        }
    };
    
    return (
        <li className="bg-slate-800/70 p-4 rounded-lg flex flex-col md:flex-row items-center gap-4 border border-slate-700">
            <div className="w-24 h-24 bg-slate-700 rounded-md flex-shrink-0 flex items-center justify-center overflow-hidden">
                {item.convertedFile ? (
                    <img src={item.convertedFile.url} alt={`Preview of ${item.file.name}`} className="w-full h-full object-cover" />
                ) : (
                    <span className="text-xs text-slate-400 p-2 text-center">Preview</span>
                )}
            </div>
            <div className="flex-grow text-center md:text-left">
                <p className="font-semibold text-slate-200 break-all">{item.file.name}</p>
                <div className="text-sm mt-1">{renderStatus()}</div>
                {item.status === ConversionStatus.ERROR && <p className="text-xs text-red-400 mt-1 break-all">{item.error}</p>}
            </div>
            {item.status === ConversionStatus.SUCCESS && (
                <button
                    onClick={handleDownload}
                    className="w-full md:w-auto mt-2 md:mt-0 flex-shrink-0 flex items-center justify-center gap-2 px-4 py-2 text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors"
                >
                    <DownloadIcon />
                    Download
                </button>
            )}
        </li>
    );
};

export const FileList: React.FC<FileListProps> = ({ items }) => {
    if (items.length === 0) {
        return null;
    }

    return (
        <div className="mt-8">
            <h2 className="text-xl font-bold mb-4 text-slate-200">Conversion Queue</h2>
            <ul className="space-y-4">
                {items.map((item) => (
                    <FileItemRow key={item.id} item={item} />
                ))}
            </ul>
        </div>
    );
};
