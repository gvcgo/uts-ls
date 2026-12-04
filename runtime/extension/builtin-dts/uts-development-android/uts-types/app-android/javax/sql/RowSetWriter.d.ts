import RowSetInternal from '../../javax/sql/RowSetInternal';
import Class from '../../java/lang/Class';
export default interface RowSetWriter {
    writeData(param0: RowSetInternal): boolean;
}
