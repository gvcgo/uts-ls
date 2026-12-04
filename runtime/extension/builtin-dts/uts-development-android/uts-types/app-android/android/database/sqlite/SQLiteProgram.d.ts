import Class from '../../../java/lang/Class';
import SQLiteClosable from '../../../android/database/sqlite/SQLiteClosable';
export default class SQLiteProgram extends SQLiteClosable {
    public static class: Class<SQLiteProgram>;
    public constructor();
    public bindNull(param0: number): void;
    public bindDouble(param0: number, param1: number): void;
    protected onAllReferencesReleased(): void;
    public clearBindings(): void;
    public bindString(param0: number, param1: string): void;
    public bindAllArgsAsStrings(param0: string[]): void;
    public bindBlob(param0: number, param1: number[]): void;
    public getUniqueId(): number;
    public bindLong(param0: number, param1: number): void;
}
