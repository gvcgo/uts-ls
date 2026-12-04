import OutputStream from '../../java/io/OutputStream';
import Class from '../../java/lang/Class';
export default class FilterOutputStream extends OutputStream {
    public static class: Class<FilterOutputStream>;
    protected out: OutputStream;
    public constructor(param0: OutputStream);
    public write(param0: number[]): void;
    public flush(): void;
    public close(): void;
    public write(param0: number[], param1: number, param2: number): void;
    public write(param0: number): void;
}
