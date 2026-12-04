import FilterInputStream from '../../../java/io/FilterInputStream';
import Inflater from '../../../java/util/zip/Inflater';
import Class from '../../../java/lang/Class';
import InputStream from '../../../java/io/InputStream';
export default class InflaterInputStream extends FilterInputStream {
    public static class: Class<InflaterInputStream>;
    protected len: number;
    protected closed: boolean;
    protected buf: number[];
    protected inf: Inflater;
    public constructor(param0: InputStream, param1: Inflater);
    public constructor(param0: InputStream);
    public constructor(param0: InputStream, param1: Inflater, param2: number);
    public read(param0: number[]): number;
    public read(): number;
    public skip(param0: number): number;
    public close(): void;
    public mark(param0: number): void;
    protected fill(): void;
    public available(): number;
    public read(param0: number[], param1: number, param2: number): number;
    public reset(): void;
    public markSupported(): boolean;
}
