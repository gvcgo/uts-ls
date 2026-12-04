import Class from '../../java/lang/Class';
import InputStream from '../../java/io/InputStream';
export default class FilterInputStream extends InputStream {
    public static class: Class<FilterInputStream>;
    protected in: InputStream;
    protected constructor(param0: InputStream);
    public mark(param0: number): void;
    public read(param0: number[]): number;
    public read(): number;
    public available(): number;
    public skip(param0: number): number;
    public read(param0: number[], param1: number, param2: number): number;
    public reset(): void;
    public close(): void;
    public markSupported(): boolean;
}
