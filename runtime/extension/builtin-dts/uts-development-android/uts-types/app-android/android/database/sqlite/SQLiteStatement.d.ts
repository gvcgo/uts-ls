import ParcelFileDescriptor from '../../../android/os/ParcelFileDescriptor';
import SQLiteProgram from '../../../android/database/sqlite/SQLiteProgram';
import Class from '../../../java/lang/Class';
export default class SQLiteStatement extends SQLiteProgram {
    public static class: Class<SQLiteStatement>;
    public constructor();
    public executeInsert(): number;
    public simpleQueryForBlobFileDescriptor(): ParcelFileDescriptor;
    public toString(): string;
    public simpleQueryForLong(): number;
    public execute(): void;
    public executeUpdateDelete(): number;
    public simpleQueryForString(): string;
}
