import DownloadResponse from '../../../../../../com/dcloud/android/downloader/core/DownloadResponse';
import DownloadThreadInfo from '../../../../../../com/dcloud/android/downloader/domain/DownloadThreadInfo';
import Runnable from '../../../../../../java/lang/Runnable';
import DownloadProgressListener from '../../../../../../com/dcloud/android/downloader/core/thread/DownloadThread/DownloadProgressListener';
import Class from '../../../../../../java/lang/Class';
import Config from '../../../../../../com/dcloud/android/downloader/config/Config';
import DownloadInfo from '../../../../../../com/dcloud/android/downloader/domain/DownloadInfo';
import InputStream from '../../../../../../java/io/InputStream';
export default class DownloadThread implements Runnable {
    public static class: Class<DownloadThread>;
    public static TAG: string;
    static DownloadProgressListener: typeof DownloadProgressListener;
    public constructor(param0: DownloadThreadInfo, param1: DownloadResponse, param2: Config, param3: DownloadInfo, param4: DownloadProgressListener);
    public run(): void;
}
