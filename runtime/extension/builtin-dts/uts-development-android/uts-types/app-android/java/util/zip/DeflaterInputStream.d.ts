import FilterInputStream from '../../../java/io/FilterInputStream';
import Class from '../../../java/lang/Class';
import Deflater from '../../../java/util/zip/Deflater';
import InputStream from '../../../java/io/InputStream';
export default class DeflaterInputStream extends FilterInputStream {
    public static class: Class<DeflaterInputStream>;
    protected def: Deflater;
    protected buf: number[];
    public constructor(param0: InputStream, param1: Deflater);
    public constructor(param0: InputStream, param1: Deflater, param2: number);
    public constructor(param0: InputStream);
    public read(param0: number[]): number;
    public read(): number;
    public skip(param0: number): number;
    public close(): void;
    public mark(param0: number): void;
    public available(): number;
    public read(param0: number[], param1: number, param2: number): number;
    public reset(): void;
    public markSupported(): boolean;
}
