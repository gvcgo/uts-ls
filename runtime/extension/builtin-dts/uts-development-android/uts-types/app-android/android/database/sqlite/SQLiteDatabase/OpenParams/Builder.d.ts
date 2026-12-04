import OpenParams from '../../../../../android/database/sqlite/SQLiteDatabase/OpenParams';
import CursorFactory from '../../../../../android/database/sqlite/SQLiteDatabase/CursorFactory';
import DatabaseErrorHandler from '../../../../../android/database/DatabaseErrorHandler';
import Class from '../../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: OpenParams);
    public constructor();
    public setLookasideConfig(param0: number, param1: number): Builder;
    public addOpenFlags(param0: number): Builder;
    public setJournalMode(param0: string): Builder;
    public removeOpenFlags(param0: number): Builder;
    public setErrorHandler(param0: DatabaseErrorHandler): Builder;
    public setOpenFlags(param0: number): Builder;
    public build(): OpenParams;
    public setIdleConnectionTimeout(param0: number): Builder;
    public setSynchronousMode(param0: string): Builder;
    public setCursorFactory(param0: CursorFactory): Builder;
}
