import FilterInputStream from '../../java/io/FilterInputStream';
import Class from '../../java/lang/Class';
import InputStream from '../../java/io/InputStream';
export default class Base64InputStream extends FilterInputStream {
    public static class: Class<Base64InputStream>;
    public constructor(param0: InputStream, param1: number);
    public mark(param0: number): void;
    public read(param0: number[]): number;
    public available(): number;
    public read(): number;
    public skip(param0: number): number;
    public read(param0: number[], param1: number, param2: number): number;
    public reset(): void;
    public close(): void;
    public markSupported(): boolean;
}
