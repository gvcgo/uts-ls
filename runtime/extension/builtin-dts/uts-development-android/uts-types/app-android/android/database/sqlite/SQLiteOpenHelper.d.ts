import Context from '../../../android/content/Context';
import OpenParams from '../../../android/database/sqlite/SQLiteDatabase/OpenParams';
import CursorFactory from '../../../android/database/sqlite/SQLiteDatabase/CursorFactory';
import AutoCloseable from '../../../java/lang/AutoCloseable';
import SQLiteDatabase from '../../../android/database/sqlite/SQLiteDatabase';
import DatabaseErrorHandler from '../../../android/database/DatabaseErrorHandler';
import Class from '../../../java/lang/Class';
export default class SQLiteOpenHelper implements AutoCloseable {
    public static class: Class<SQLiteOpenHelper>;
    public constructor(param0: Context, param1: string, param2: CursorFactory, param3: number);
    public constructor(param0: Context, param1: string, param2: number, param3: OpenParams);
    public constructor(param0: Context, param1: string, param2: CursorFactory, param3: number, param4: DatabaseErrorHandler);
    public onDowngrade(param0: SQLiteDatabase, param1: number, param2: number): void;
    public close(): void;
    public setIdleConnectionTimeout(param0: number): void;
    public setWriteAheadLoggingEnabled(param0: boolean): void;
    public getDatabaseName(): string;
    public onCreate(param0: SQLiteDatabase): void;
    public onUpgrade(param0: SQLiteDatabase, param1: number, param2: number): void;
    public getReadableDatabase(): SQLiteDatabase;
    public setOpenParams(param0: OpenParams): void;
    public onOpen(param0: SQLiteDatabase): void;
    public getWritableDatabase(): SQLiteDatabase;
    public setLookasideConfig(param0: number, param1: number): void;
    public onConfigure(param0: SQLiteDatabase): void;
}
