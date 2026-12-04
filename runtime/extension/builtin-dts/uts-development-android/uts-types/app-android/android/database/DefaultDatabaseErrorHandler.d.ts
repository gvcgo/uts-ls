import SQLiteDatabase from '../../android/database/sqlite/SQLiteDatabase';
import DatabaseErrorHandler from '../../android/database/DatabaseErrorHandler';
import Class from '../../java/lang/Class';
export default class DefaultDatabaseErrorHandler implements DatabaseErrorHandler {
    public static class: Class<DefaultDatabaseErrorHandler>;
    public constructor();
    public onCorruption(param0: SQLiteDatabase): void;
}
