import Writer from '../../java/io/Writer';
import Class from '../../java/lang/Class';
export default class FilterWriter extends Writer {
    public static class: Class<FilterWriter>;
    protected out: Writer;
    protected constructor(param0: Writer);
    public write(param0: string): void;
    public flush(): void;
    public write(param0: string[]): void;
    public write(param0: string, param1: number, param2: number): void;
    public close(): void;
    public write(param0: number): void;
    public write(param0: string[], param1: number, param2: number): void;
}
