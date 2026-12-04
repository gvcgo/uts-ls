import Context from '../../../../../android/content/Context';
import DownloadThreadInfo from '../../../../../com/dcloud/android/downloader/domain/DownloadThreadInfo';
import DownloadDBController from '../../../../../com/dcloud/android/downloader/db/DownloadDBController';
import SQLiteDatabase from '../../../../../android/database/sqlite/SQLiteDatabase';
import List from '../../../../../java/util/List';
import DefaultDownloadHelper from '../../../../../com/dcloud/android/downloader/db/DefaultDownloadHelper';
import Class from '../../../../../java/lang/Class';
import Config from '../../../../../com/dcloud/android/downloader/config/Config';
import DownloadInfo from '../../../../../com/dcloud/android/downloader/domain/DownloadInfo';
import Cursor from '../../../../../android/database/Cursor';
export default class DefaultDownloadDBController implements DownloadDBController {
    public static class: Class<DefaultDownloadDBController>;
    public static DOWNLOAD_THREAD_INFO_COLUMNS: string[];
    public static SQL_UPDATE_DOWNLOAD_THREAD_INFO: string;
    public static SQL_UPDATE_DOWNLOAD_INFO: string;
    public static DOWNLOAD_INFO_COLUMNS: string[];
    public static SQL_UPDATE_DOWNLOADING_INFO_STATUS: string;
    public constructor(param0: Context, param1: Config);
    public findAllDownloaded(): List<any>;
    public pauseAllDownloading(): void;
    public findDownloadedInfoById(param0: number): DownloadInfo;
    public createOrUpdate(param0: DownloadInfo): void;
    public delete(param0: DownloadInfo): void;
    public delete(param0: DownloadThreadInfo): void;
    public createOrUpdate(param0: DownloadThreadInfo): void;
    public findAllDownloading(): List<any>;
}
