import Closeable from '../../java/io/Closeable';
import Class from '../../java/lang/Class';
export default class InputStream implements Closeable {
    public static class: Class<InputStream>;
    public constructor();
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
