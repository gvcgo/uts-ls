import OutputStream from '../../java/io/OutputStream';
import Class from '../../java/lang/Class';
import FilterOutputStream from '../../java/io/FilterOutputStream';
export default class BufferedOutputStream extends FilterOutputStream {
    public static class: Class<BufferedOutputStream>;
    protected buf: number[];
    protected count: number;
    public constructor(param0: OutputStream);
    public constructor(param0: OutputStream, param1: number);
    public flush(): void;
    public write(param0: number[]): void;
    public write(param0: number[], param1: number, param2: number): void;
    public write(param0: number): void;
}
