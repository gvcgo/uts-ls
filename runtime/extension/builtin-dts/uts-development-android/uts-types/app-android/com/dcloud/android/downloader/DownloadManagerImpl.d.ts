import DCDownloadManager from '../../../../com/dcloud/android/downloader/callback/DCDownloadManager';
import Context from '../../../../android/content/Context';
import DownloadResponse from '../../../../com/dcloud/android/downloader/core/DownloadResponse';
import ConcurrentHashMap from '../../../../java/util/concurrent/ConcurrentHashMap';
import DownloadTaskListener from '../../../../com/dcloud/android/downloader/core/DownloadTaskImpl/DownloadTaskListener';
import DownloadDBController from '../../../../com/dcloud/android/downloader/db/DownloadDBController';
import List from '../../../../java/util/List';
import Class from '../../../../java/lang/Class';
import Config from '../../../../com/dcloud/android/downloader/config/Config';
import DownloadInfo from '../../../../com/dcloud/android/downloader/domain/DownloadInfo';
import ExecutorService from '../../../../java/util/concurrent/ExecutorService';
export default class DownloadManagerImpl implements DCDownloadManager, DownloadTaskListener {
    public static class: Class<DownloadManagerImpl>;
    public remove(param0: DownloadInfo): void;
    public download(param0: DownloadInfo): void;
    public getDownloadDBController(): DownloadDBController;
    public findAllDownloaded(): List<any>;
    public onDestroy(): void;
    public pause(param0: DownloadInfo): void;
    public isExecute(): boolean;
    public resume(param0: DownloadInfo): void;
    public getDownloadById(param0: number): DownloadInfo;
    public onDownloadSuccess(param0: DownloadInfo): void;
    public findAllDownloading(): List<any>;
    public static getInstance(param0: Context, param1: Config): DCDownloadManager;
}
