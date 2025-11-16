
export enum ConversionStatus {
    PENDING = 'PENDING',
    CONVERTING = 'CONVERTING',
    SUCCESS = 'SUCCESS',
    ERROR = 'ERROR',
}

export type ConversionFormat = 'jpeg' | 'png' | 'webp' | 'bmp' | 'tiff';

export interface FileItem {
    id: string;
    file: File;
    status: ConversionStatus;
    convertedFile: {
        url: string;
        blob: Blob;
        name: string;
    } | null;
    error: string | null;
}