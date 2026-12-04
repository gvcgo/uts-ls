import SQLiteDatabase from '../../../../android/database/sqlite/SQLiteDatabase';
import Class from '../../../../java/lang/Class';
import SQLiteCursorDriver from '../../../../android/database/sqlite/SQLiteCursorDriver';
import Cursor from '../../../../android/database/Cursor';
import SQLiteQuery from '../../../../android/database/sqlite/SQLiteQuery';
export default interface CursorFactory {
    newCursor(param0: SQLiteDatabase, param1: SQLiteCursorDriver, param2: string, param3: SQLiteQuery): Cursor;
}
