import CursorFactory from '../../../android/database/sqlite/SQLiteDatabase/CursorFactory';
import Class from '../../../java/lang/Class';
import Cursor from '../../../android/database/Cursor';
export default interface SQLiteCursorDriver {
    cursorDeactivated(): void;
    setBindArguments(param0: string[]): void;
    cursorRequeried(param0: Cursor): void;
    query(param0: CursorFactory, param1: string[]): Cursor;
    cursorClosed(): void;
}
