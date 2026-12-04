import DataInput from '../../java/io/DataInput';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import AutoCloseable from '../../java/lang/AutoCloseable';
export default interface ObjectInput extends DataInput, AutoCloseable {
    read(param0: number[]): number;
    read(): number;
    available(): number;
    skip(param0: number): number;
    read(param0: number[], param1: number, param2: number): number;
    readObject(): Object;
    close(): void;
}
