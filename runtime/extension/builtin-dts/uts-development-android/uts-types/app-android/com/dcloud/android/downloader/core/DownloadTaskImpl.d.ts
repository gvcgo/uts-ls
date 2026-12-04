import DownloadResponse from '../../../../../com/dcloud/android/downloader/core/DownloadResponse';
import AtomicBoolean from '../../../../../java/util/concurrent/atomic/AtomicBoolean';
import DownloadException from '../../../../../com/dcloud/android/downloader/exception/DownloadException';
import DownloadTask from '../../../../../com/dcloud/android/downloader/core/task/DownloadTask';
import DownloadTaskListener from '../../../../../com/dcloud/android/downloader/core/DownloadTaskImpl/DownloadTaskListener';
import List from '../../../../../java/util/List';
import DownloadProgressListener from '../../../../../com/dcloud/android/downloader/core/thread/DownloadThread/DownloadProgressListener';
import OnGetFileInfoListener from '../../../../../com/dcloud/android/downloader/core/task/GetFileInfoTask/OnGetFileInfoListener';
import Class from '../../../../../java/lang/Class';
import Config from '../../../../../com/dcloud/android/downloader/config/Config';
import DownloadInfo from '../../../../../com/dcloud/android/downloader/domain/DownloadInfo';
import ExecutorService from '../../../../../java/util/concurrent/ExecutorService';
export default class DownloadTaskImpl implements DownloadTask, OnGetFileInfoListener, DownloadProgressListener {
    public static class: Class<DownloadTaskImpl>;
    static DownloadTaskListener: typeof DownloadTaskListener;
    public constructor(param0: ExecutorService, param1: DownloadResponse, param2: DownloadInfo, param3: Config, param4: DownloadTaskListener);
    public onProgress(): void;
    public onDownloadSuccess(): void;
    public start(): void;
    public onFailed(param0: DownloadException): void;
    public onSuccess(param0: number, param1: boolean): void;
}
