import HttpURLConnection from '../../../../../../java/net/HttpURLConnection';
import DownloadResponse from '../../../../../../com/dcloud/android/downloader/core/DownloadResponse';
import OnGetFileInfoListener from '../../../../../../com/dcloud/android/downloader/core/task/GetFileInfoTask/OnGetFileInfoListener';
import Class from '../../../../../../java/lang/Class';
import DownloadInfo from '../../../../../../com/dcloud/android/downloader/domain/DownloadInfo';
import Runnable from '../../../../../../java/lang/Runnable';
export default class GetFileInfoTask implements Runnable {
    public static class: Class<GetFileInfoTask>;
    static OnGetFileInfoListener: typeof OnGetFileInfoListener;
    public constructor(param0: DownloadResponse, param1: DownloadInfo, param2: OnGetFileInfoListener);
    public run(): void;
}
