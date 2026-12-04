import SQLiteDatabase from '../../../android/database/sqlite/SQLiteDatabase';
import Class from '../../../java/lang/Class';
import ContentValues from '../../../android/content/ContentValues';
export default class InsertHelper {
    public static class: Class<InsertHelper>;
    public constructor(param0: SQLiteDatabase, param1: string);
    public bindNull(param0: number): void;
    public replace(param0: ContentValues): number;
    public bind(param0: number, param1: boolean): void;
    public close(): void;
    public prepareForInsert(): void;
    public prepareForReplace(): void;
    public insert(param0: ContentValues): number;
    public getColumnIndex(param0: string): number;
    public bind(param0: number, param1: number[]): void;
    public bind(param0: number, param1: string): void;
    public bind(param0: number, param1: number): void;
    public bind(param0: number, param1: number): void;
    public execute(): number;
    public bind(param0: number, param1: number): void;
    public bind(param0: number, param1: number): void;
}
