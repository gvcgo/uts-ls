import OutputStream from '../../../java/io/OutputStream';
import Class from '../../../java/lang/Class';
import FilterOutputStream from '../../../java/io/FilterOutputStream';
import Deflater from '../../../java/util/zip/Deflater';
export default class DeflaterOutputStream extends FilterOutputStream {
    public static class: Class<DeflaterOutputStream>;
    protected def: Deflater;
    protected buf: number[];
    public constructor(param0: OutputStream, param1: Deflater);
    public constructor(param0: OutputStream, param1: Deflater, param2: boolean);
    public constructor(param0: OutputStream, param1: boolean);
    public constructor(param0: OutputStream);
    public constructor(param0: OutputStream, param1: Deflater, param2: number, param3: boolean);
    public constructor(param0: OutputStream, param1: Deflater, param2: number);
    public flush(): void;
    public finish(): void;
    public close(): void;
    public write(param0: number): void;
    public write(param0: number[]): void;
    protected deflate(): void;
    public write(param0: number[], param1: number, param2: number): void;
}
