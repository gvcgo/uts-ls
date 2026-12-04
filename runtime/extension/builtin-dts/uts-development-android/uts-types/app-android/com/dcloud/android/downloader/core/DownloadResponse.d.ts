import DownloadException from '../../../../../com/dcloud/android/downloader/exception/DownloadException';
import Class from '../../../../../java/lang/Class';
import DownloadInfo from '../../../../../com/dcloud/android/downloader/domain/DownloadInfo';
export default interface DownloadResponse {
    onStatusChanged(param0: DownloadInfo): void;
    handleException(param0: DownloadException): void;
}
