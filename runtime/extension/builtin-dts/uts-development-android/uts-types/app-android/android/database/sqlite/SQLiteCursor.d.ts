import CursorWindow from '../../../android/database/CursorWindow';
import SQLiteDatabase from '../../../android/database/sqlite/SQLiteDatabase';
import Class from '../../../java/lang/Class';
import AbstractWindowedCursor from '../../../android/database/AbstractWindowedCursor';
import SQLiteCursorDriver from '../../../android/database/sqlite/SQLiteCursorDriver';
import SQLiteQuery from '../../../android/database/sqlite/SQLiteQuery';
export default class SQLiteCursor extends AbstractWindowedCursor {
    public static class: Class<SQLiteCursor>;
    public constructor(param0: SQLiteDatabase, param1: SQLiteCursorDriver, param2: string, param3: SQLiteQuery);
    public constructor(param0: SQLiteCursorDriver, param1: string, param2: SQLiteQuery);
    public getColumnNames(): string[];
    public setSelectionArguments(param0: string[]): void;
    public setFillWindowForwardOnly(param0: boolean): void;
    public requery(): boolean;
    public close(): void;
    public setWindow(param0: CursorWindow): void;
    public getDatabase(): SQLiteDatabase;
    public onMove(param0: number, param1: number): boolean;
    protected finalize(): void;
    public getColumnIndex(param0: string): number;
    public deactivate(): void;
    public getCount(): number;
}
