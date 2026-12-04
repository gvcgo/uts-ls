import Class from '../../../../../../../java/lang/Class';
export default interface DownloadProgressListener {
    onProgress(): void;
    onDownloadSuccess(): void;
}
