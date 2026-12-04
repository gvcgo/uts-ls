import Writer from '../../java/io/Writer';
import Class from '../../java/lang/Class';
export default class BufferedWriter extends Writer {
    public static class: Class<BufferedWriter>;
    public constructor(param0: Writer);
    public constructor(param0: Writer, param1: number);
    public write(param0: string): void;
    public newLine(): void;
    public flush(): void;
    public write(param0: string[]): void;
    public write(param0: string, param1: number, param2: number): void;
    public close(): void;
    public write(param0: number): void;
    public write(param0: string[], param1: number, param2: number): void;
}
