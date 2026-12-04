import SQLOutput from '../../java/sql/SQLOutput';
import SQLInput from '../../java/sql/SQLInput';
import Class from '../../java/lang/Class';
export default interface SQLData {
    getSQLTypeName(): string;
    readSQL(param0: SQLInput, param1: string): void;
    writeSQL(param0: SQLOutput): void;
}
