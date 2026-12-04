import Connection from '../../java/sql/Connection';
import ResultSet from '../../java/sql/ResultSet';
import RowSetMetaData from '../../javax/sql/RowSetMetaData';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default interface RowSetInternal {
    getConnection(): Connection;
    setMetaData(param0: RowSetMetaData): void;
    getOriginal(): ResultSet;
    getOriginalRow(): ResultSet;
    getParams(): Object[];
}
