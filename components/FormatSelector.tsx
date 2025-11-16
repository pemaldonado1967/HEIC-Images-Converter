
import React from 'react';
import type { ConversionFormat } from '../types';

interface FormatSelectorProps {
    selectedFormat: ConversionFormat;
    onFormatChange: (format: ConversionFormat) => void;
    disabled: boolean;
}

export const FormatSelector: React.FC<FormatSelectorProps> = ({ selectedFormat, onFormatChange, disabled }) => {
    return (
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <label htmlFor="format-select" className="text-lg font-semibold text-slate-200 flex-shrink-0">
                Convert to:
            </label>
            <select
                id="format-select"
                value={selectedFormat}
                onChange={(e) => onFormatChange(e.target.value as ConversionFormat)}
                disabled={disabled}
                className="w-full sm:w-auto bg-slate-700 border border-slate-600 text-white text-md rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-3 disabled:opacity-50"
            >
                <option value="jpeg">JPEG</option>
                <option value="png">PNG</option>
                <option value="webp">WEBP</option>
                <option value="bmp">BMP</option>
                <option value="tiff">TIFF</option>
            </select>
        </div>
    );
};