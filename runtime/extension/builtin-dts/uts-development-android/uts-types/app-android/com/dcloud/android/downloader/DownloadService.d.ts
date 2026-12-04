import DCDownloadManager from '../../../../com/dcloud/android/downloader/callback/DCDownloadManager';
import Context from '../../../../android/content/Context';
import Service from '../../../../android/app/Service';
import Intent from '../../../../android/content/Intent';
import Class from '../../../../java/lang/Class';
import Config from '../../../../com/dcloud/android/downloader/config/Config';
import IBinder from '../../../../android/os/IBinder';
export default class DownloadService extends Service {
    public static class: Class<DownloadService>;
    public static downloadManager: DCDownloadManager;
    public constructor();
    public onDestroy(): void;
    public onBind(param0: Intent): IBinder;
    public static getDownloadManager(param0: Context): DCDownloadManager;
    public static getDownloadManager(param0: Context, param1: Config): DCDownloadManager;
}
