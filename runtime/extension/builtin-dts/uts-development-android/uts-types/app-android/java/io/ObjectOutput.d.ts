import DataOutput from '../../java/io/DataOutput';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import AutoCloseable from '../../java/lang/AutoCloseable';
export default interface ObjectOutput extends DataOutput, AutoCloseable {
    write(param0: number[]): void;
    flush(): void;
    close(): void;
    writeObject(param0: Object): void;
    write(param0: number[], param1: number, param2: number): void;
    write(param0: number): void;
}
