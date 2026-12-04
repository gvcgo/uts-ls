import FilterInputStream from '../../java/io/FilterInputStream';
import Class from '../../java/lang/Class';
import InputStream from '../../java/io/InputStream';
export default class PushbackInputStream extends FilterInputStream {
    public static class: Class<PushbackInputStream>;
    protected pos: number;
    protected buf: number[];
    public constructor(param0: InputStream);
    public constructor(param0: InputStream, param1: number);
    public read(param0: number[]): number;
    public read(): number;
    public skip(param0: number): number;
    public close(): void;
    public unread(param0: number[]): void;
    public mark(param0: number): void;
    public unread(param0: number[], param1: number, param2: number): void;
    public available(): number;
    public read(param0: number[], param1: number, param2: number): number;
    public reset(): void;
    public markSupported(): boolean;
    public unread(param0: number): void;
}
