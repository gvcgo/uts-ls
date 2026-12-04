import Class from '../../java/lang/Class';
import InputStream from '../../java/io/InputStream';
export default class StringBufferInputStream extends InputStream {
    public static class: Class<StringBufferInputStream>;
    protected count: number;
    protected pos: number;
    protected buffer: string;
    public constructor(param0: string);
    public read(param0: number[]): number;
    public available(): number;
    public read(): number;
    public skip(param0: number): number;
    public read(param0: number[], param1: number, param2: number): number;
    public reset(): void;
}
