import Closeable from '../../java/io/Closeable';
import Class from '../../java/lang/Class';
import Flushable from '../../java/io/Flushable';
export default class OutputStream implements Closeable, Flushable {
    public static class: Class<OutputStream>;
    public constructor();
    public write(param0: number[]): void;
    public flush(): void;
    public close(): void;
    public write(param0: number[], param1: number, param2: number): void;
    public write(param0: number): void;
}
