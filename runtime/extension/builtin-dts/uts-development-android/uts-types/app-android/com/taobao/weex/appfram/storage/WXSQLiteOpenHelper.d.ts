import Context from '../../../../../android/content/Context';
import SQLiteDatabase from '../../../../../android/database/sqlite/SQLiteDatabase';
import SQLiteOpenHelper from '../../../../../android/database/sqlite/SQLiteOpenHelper';
import SimpleDateFormat from '../../../../../java/text/SimpleDateFormat';
import Class from '../../../../../java/lang/Class';
export default class WXSQLiteOpenHelper extends SQLiteOpenHelper {
    public static class: Class<WXSQLiteOpenHelper>;
    public static COLUMN_KEY: string;
    public static COLUMN_VALUE: string;
    public static COLUMN_PERSISTENT: string;
    public static TAG_STORAGE: string;
    public static TABLE_STORAGE: string;
    public static sDateFormatter: SimpleDateFormat;
    public static COLUMN_TIMESTAMP: string;
    public constructor(param0: Context);
    public ensureDatabase(): void;
    public getDatabase(): SQLiteDatabase;
    public onCreate(param0: SQLiteDatabase): void;
    public onUpgrade(param0: SQLiteDatabase, param1: number, param2: number): void;
    public closeDatabase(): void;
    public setMaximumSize(param0: number): void;
}
