import OutputStream from '../../java/io/OutputStream';
import PipedInputStream from '../../java/io/PipedInputStream';
import Class from '../../java/lang/Class';
export default class PipedOutputStream extends OutputStream {
    public static class: Class<PipedOutputStream>;
    public constructor();
    public constructor(param0: PipedInputStream);
    public flush(): void;
    public write(param0: number[]): void;
    public connect(param0: PipedInputStream): void;
    public close(): void;
    public write(param0: number[], param1: number, param2: number): void;
    public write(param0: number): void;
}
