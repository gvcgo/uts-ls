import Wrapper from '../../java/sql/Wrapper';
import Class from '../../java/lang/Class';
export default interface ResultSetMetaData extends Wrapper {
    static columnNullableUnknown: number;
    static columnNoNulls: number;
    static columnNullable: number;
    isAutoIncrement(param0: number): boolean;
    getColumnCount(): number;
    isDefinitelyWritable(param0: number): boolean;
    getColumnType(param0: number): number;
    getPrecision(param0: number): number;
    getTableName(param0: number): string;
    getColumnName(param0: number): string;
    getColumnClassName(param0: number): string;
    getColumnDisplaySize(param0: number): number;
    getScale(param0: number): number;
    getCatalogName(param0: number): string;
    isWritable(param0: number): boolean;
    isSigned(param0: number): boolean;
    getSchemaName(param0: number): string;
    getColumnTypeName(param0: number): string;
    isSearchable(param0: number): boolean;
    isCurrency(param0: number): boolean;
    isReadOnly(param0: number): boolean;
    getColumnLabel(param0: number): string;
    isCaseSensitive(param0: number): boolean;
    isNullable(param0: number): number;
}
