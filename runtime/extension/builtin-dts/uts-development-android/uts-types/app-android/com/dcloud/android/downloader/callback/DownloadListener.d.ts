import DownloadException from '../../../../../com/dcloud/android/downloader/exception/DownloadException';
import Class from '../../../../../java/lang/Class';
import DownloadInfo from '../../../../../com/dcloud/android/downloader/domain/DownloadInfo';
export default interface DownloadListener {
    onDownloading(param0: number, param1: number): void;
    onDownloadFailed(param0: DownloadInfo, param1: DownloadException): void;
    onStart(): void;
    onWaited(): void;
    onPaused(): void;
    onDownloadSuccess(param0: DownloadInfo): void;
    onRemoved(): void;
}
