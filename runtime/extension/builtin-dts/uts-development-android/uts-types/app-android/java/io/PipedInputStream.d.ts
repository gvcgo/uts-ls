import Class from '../../java/lang/Class';
import PipedOutputStream from '../../java/io/PipedOutputStream';
import InputStream from '../../java/io/InputStream';
export default class PipedInputStream extends InputStream {
    public static class: Class<PipedInputStream>;
    protected in: number;
    protected out: number;
    protected buffer: number[];
    protected static PIPE_SIZE: number;
    public constructor(param0: number);
    public constructor(param0: PipedOutputStream, param1: number);
    public constructor(param0: PipedOutputStream);
    public constructor();
    public read(param0: number[]): number;
    protected receive(param0: number): void;
    public read(): number;
    public close(): void;
    public connect(param0: PipedOutputStream): void;
    public available(): number;
    public read(param0: number[], param1: number, param2: number): number;
}
