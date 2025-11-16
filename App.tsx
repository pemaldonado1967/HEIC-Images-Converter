
import React, { useState, useCallback, useMemo } from 'react';
import { FileUploader } from './components/FileUploader';
import { FormatSelector } from './components/FormatSelector';
import { FileList } from './components/FileList';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { DownloadIcon, ZapIcon } from './components/Icons';
import type { FileItem, ConversionFormat } from './types';
import { ConversionStatus } from './types';

// Let TypeScript know heic2any is available globally from the CDN script
declare const heic2any: any;

const App: React.FC = () => {
    const [fileItems, setFileItems] = useState<FileItem[]>([]);
    const [targetFormat, setTargetFormat] = useState<ConversionFormat>('jpeg');
    const [isConverting, setIsConverting] = useState(false);

    const handleFilesSelected = useCallback((files: File[]) => {
        const heicFiles = files
            .filter(file => /\.(heic|heif)$/i.test(file.name))
            .map(file => ({
                id: `${file.name}-${file.lastModified}`,
                file,
                status: ConversionStatus.PENDING,
                convertedFile: null,
                error: null,
            }));
        
        const nonHeicFiles = files
            .filter(file => !/\.(heic|heif)$/i.test(file.name));

        if(nonHeicFiles.length > 0) {
            alert(`Only .heic and .heif files are supported. ${nonHeicFiles.length} non-HEIC file(s) were ignored.`);
        }
        
        setFileItems(prev => [...prev, ...heicFiles]);
    }, []);

    const updateFileItemStatus = (id: string, status: ConversionStatus, convertedFile: { url: string; blob: Blob; name: string } | null = null, error: string | null = null) => {
        setFileItems(prev => prev.map(item => item.id === id ? { ...item, status, convertedFile, error } : item));
    };

    const handleConvert = async () => {
        const itemsToConvert = fileItems.filter(item => item.status === ConversionStatus.PENDING);
        if (itemsToConvert.length === 0) {
            alert("Please select HEIC files to convert, or all selected files are already converted.");
            return;
        }

        setIsConverting(true);

        const conversionPromises = itemsToConvert.map(async (item) => {
            updateFileItemStatus(item.id, ConversionStatus.CONVERTING);
            try {
                const conversionResult: Blob = await heic2any({
                    blob: item.file,
                    to: targetFormat,
                    quality: 0.9,
                });

                const originalName = item.file.name.substring(0, item.file.name.lastIndexOf('.'));
                const newName = `${originalName}.${targetFormat}`;
                const url = URL.createObjectURL(conversionResult);
                
                updateFileItemStatus(item.id, ConversionStatus.SUCCESS, { url, blob: conversionResult, name: newName });
            } catch (e) {
                const error = e instanceof Error ? e.message : 'An unknown error occurred';
                console.error(`Failed to convert ${item.file.name}:`, e);
                updateFileItemStatus(item.id, ConversionStatus.ERROR, null, `Conversion failed: ${error}`);
            }
        });

        await Promise.all(conversionPromises);
        setIsConverting(false);
    };
    
    const handleClearAll = () => {
        fileItems.forEach(item => {
            if(item.convertedFile?.url) {
                URL.revokeObjectURL(item.convertedFile.url);
            }
        });
        setFileItems([]);
    };

    const successfulConversions = useMemo(() => fileItems.filter(item => item.status === ConversionStatus.SUCCESS && item.convertedFile), [fileItems]);

    const handleDownloadAll = () => {
        successfulConversions.forEach(item => {
            if (item.convertedFile) {
                const link = document.createElement('a');
                link.href = item.convertedFile.url;
                link.download = item.convertedFile.name;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            }
        });
    };

    return (
        <div className="min-h-screen flex flex-col items-center p-4 sm:p-6 md:p-8 font-sans">
            <Header />
            <main className="w-full max-w-4xl mx-auto flex-grow">
                <div className="bg-slate-800/50 rounded-2xl shadow-2xl p-6 md:p-8 border border-slate-700 backdrop-blur-sm">
                    <FileUploader onFilesSelected={handleFilesSelected} disabled={isConverting} />
                    
                    {fileItems.length > 0 && (
                        <>
                            <div className="my-6 md:my-8 border-t border-slate-700"></div>
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                                <FormatSelector
                                    selectedFormat={targetFormat}
                                    onFormatChange={setTargetFormat}
                                    disabled={isConverting}
                                />
                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={handleConvert}
                                        disabled={isConverting || fileItems.every(f => f.status !== ConversionStatus.PENDING)}
                                        className="w-full md:w-auto flex-1 md:flex-none justify-center group flex items-center gap-2 px-6 py-3 text-lg font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-300 shadow-lg shadow-indigo-600/30"
                                    >
                                        <ZapIcon />
                                        {isConverting ? 'Converting...' : 'Convert'}
                                    </button>
                                </div>
                            </div>

                            <FileList items={fileItems} />

                            <div className="mt-8 flex flex-col sm:flex-row gap-4">
                                {successfulConversions.length > 1 && (
                                     <button
                                        onClick={handleDownloadAll}
                                        className="w-full sm:w-auto flex-1 justify-center group flex items-center gap-2 px-6 py-3 font-semibold text-white bg-green-600 rounded-lg hover:bg-green-700 disabled:bg-slate-600 transition-colors"
                                    >
                                        <DownloadIcon />
                                        Download All ({successfulConversions.length})
                                    </button>
                                )}
                                <button
                                    onClick={handleClearAll}
                                    disabled={isConverting}
                                    className="w-full sm:w-auto flex-1 sm:flex-none justify-center px-6 py-3 font-semibold text-slate-300 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                                >
                                    Clear All
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default App;
