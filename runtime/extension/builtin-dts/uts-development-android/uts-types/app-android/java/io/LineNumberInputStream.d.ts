import FilterInputStream from '../../java/io/FilterInputStream';
import Class from '../../java/lang/Class';
import InputStream from '../../java/io/InputStream';
export default class LineNumberInputStream extends FilterInputStream {
    public static class: Class<LineNumberInputStream>;
    public constructor(param0: InputStream);
    public mark(param0: number): void;
    public read(param0: number[]): number;
    public available(): number;
    public read(): number;
    public skip(param0: number): number;
    public setLineNumber(param0: number): void;
    public read(param0: number[], param1: number, param2: number): number;
    public reset(): void;
    public getLineNumber(): number;
}
