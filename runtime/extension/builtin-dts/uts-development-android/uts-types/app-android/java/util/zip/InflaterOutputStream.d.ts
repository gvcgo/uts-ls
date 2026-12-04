import OutputStream from '../../../java/io/OutputStream';
import Inflater from '../../../java/util/zip/Inflater';
import Class from '../../../java/lang/Class';
import FilterOutputStream from '../../../java/io/FilterOutputStream';
export default class InflaterOutputStream extends FilterOutputStream {
    public static class: Class<InflaterOutputStream>;
    protected buf: number[];
    protected inf: Inflater;
    public constructor(param0: OutputStream);
    public constructor(param0: OutputStream, param1: Inflater, param2: number);
    public constructor(param0: OutputStream, param1: Inflater);
    public flush(): void;
    public write(param0: number[]): void;
    public close(): void;
    public finish(): void;
    public write(param0: number[], param1: number, param2: number): void;
    public write(param0: number): void;
}
