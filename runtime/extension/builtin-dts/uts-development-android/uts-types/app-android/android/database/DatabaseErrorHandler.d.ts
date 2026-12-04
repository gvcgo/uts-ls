import SQLiteDatabase from '../../android/database/sqlite/SQLiteDatabase';
import Class from '../../java/lang/Class';
export default interface DatabaseErrorHandler {
    onCorruption(param0: SQLiteDatabase): void;
}
