import SQLiteDatabase from '../../../../../android/database/sqlite/SQLiteDatabase';
import Context from '../../../../../android/content/Context';
import SQLiteOpenHelper from '../../../../../android/database/sqlite/SQLiteOpenHelper';
import Class from '../../../../../java/lang/Class';
import Config from '../../../../../com/dcloud/android/downloader/config/Config';
export default class DefaultDownloadHelper extends SQLiteOpenHelper {
    public static class: Class<DefaultDownloadHelper>;
    public static TABLE_NAME_DOWNLOAD_INFO: string;
    public static TABLE_NAME_DOWNLOAD_THREAD_INFO: string;
    public constructor(param0: Context, param1: Config);
    public onCreate(param0: SQLiteDatabase): void;
    public onUpgrade(param0: SQLiteDatabase, param1: number, param2: number): void;
}
