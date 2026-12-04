import RowSetInternal from '../../javax/sql/RowSetInternal';
import Class from '../../java/lang/Class';
export default interface RowSetReader {
    readData(param0: RowSetInternal): void;
}
