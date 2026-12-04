import Class from '../../../../../../java/lang/Class';
import DownloadInfo from '../../../../../../com/dcloud/android/downloader/domain/DownloadInfo';
export default interface DownloadTaskListener {
    onDownloadSuccess(param0: DownloadInfo): void;
}
