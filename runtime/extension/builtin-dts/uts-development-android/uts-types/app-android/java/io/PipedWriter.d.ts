import PipedReader from '../../java/io/PipedReader';
import Writer from '../../java/io/Writer';
import Class from '../../java/lang/Class';
export default class PipedWriter extends Writer {
    public static class: Class<PipedWriter>;
    public constructor();
    public constructor(param0: PipedReader);
    public write(param0: string): void;
    public flush(): void;
    public write(param0: string[]): void;
    public write(param0: string, param1: number, param2: number): void;
    public close(): void;
    public write(param0: number): void;
    public write(param0: string[], param1: number, param2: number): void;
    public connect(param0: PipedReader): void;
}
