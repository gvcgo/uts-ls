import CursorFactory from '../../../../android/database/sqlite/SQLiteDatabase/CursorFactory';
import DatabaseErrorHandler from '../../../../android/database/DatabaseErrorHandler';
import Class from '../../../../java/lang/Class';
import Builder from '../../../../android/database/sqlite/SQLiteDatabase/OpenParams/Builder';
export default class OpenParams {
    public static class: Class<OpenParams>;
    static Builder: typeof Builder;
    public getIdleConnectionTimeout(): number;
    public getLookasideSlotCount(): number;
    public getCursorFactory(): CursorFactory;
    public getSynchronousMode(): string;
    public getJournalMode(): string;
    public getLookasideSlotSize(): number;
    public getErrorHandler(): DatabaseErrorHandler;
    public getOpenFlags(): number;
}
