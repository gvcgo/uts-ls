import Class from '../../java/lang/Class';
import InputStream from '../../java/io/InputStream';
export default class ByteArrayInputStream extends InputStream {
    public static class: Class<ByteArrayInputStream>;
    protected mark: number;
    protected pos: number;
    protected buf: number[];
    protected count: number;
    public constructor(param0: number[]);
    public constructor(param0: number[], param1: number, param2: number);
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
