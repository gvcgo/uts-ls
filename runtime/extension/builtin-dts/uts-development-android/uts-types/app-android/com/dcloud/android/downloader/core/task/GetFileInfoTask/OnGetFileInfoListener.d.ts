import DownloadException from '../../../../../../../com/dcloud/android/downloader/exception/DownloadException';
import Class from '../../../../../../../java/lang/Class';
export default interface OnGetFileInfoListener {
    onFailed(param0: DownloadException): void;
    onSuccess(param0: number, param1: boolean): void;
}
