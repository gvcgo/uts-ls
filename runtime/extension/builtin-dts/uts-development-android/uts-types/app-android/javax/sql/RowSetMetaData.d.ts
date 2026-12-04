import Class from '../../java/lang/Class';
import ResultSetMetaData from '../../java/sql/ResultSetMetaData';
export default interface RowSetMetaData extends ResultSetMetaData {
    setCaseSensitive(param0: number, param1: boolean): void;
    setSchemaName(param0: number, param1: string): void;
    setColumnName(param0: number, param1: string): void;
    setSigned(param0: number, param1: boolean): void;
    setColumnDisplaySize(param0: number, param1: number): void;
    setCatalogName(param0: number, param1: string): void;
    setNullable(param0: number, param1: number): void;
    setPrecision(param0: number, param1: number): void;
    setScale(param0: number, param1: number): void;
    setColumnCount(param0: number): void;
    setTableName(param0: number, param1: string): void;
    setAutoIncrement(param0: number, param1: boolean): void;
    setSearchable(param0: number, param1: boolean): void;
    setColumnTypeName(param0: number, param1: string): void;
    setCurrency(param0: number, param1: boolean): void;
    setColumnLabel(param0: number, param1: string): void;
    setColumnType(param0: number, param1: number): void;
}
