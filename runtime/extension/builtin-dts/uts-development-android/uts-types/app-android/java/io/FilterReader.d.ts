import CharBuffer from '../../java/nio/CharBuffer';
import Class from '../../java/lang/Class';
import Reader from '../../java/io/Reader';
export default class FilterReader extends Reader {
    public static class: Class<FilterReader>;
    protected in: Reader;
    protected constructor(param0: Reader);
    public ready(): boolean;
    public mark(param0: number): void;
    public read(param0: CharBuffer): number;
    public read(param0: string[]): number;
    public read(): number;
    public skip(param0: number): number;
    public read(param0: string[], param1: number, param2: number): number;
    public reset(): void;
    public close(): void;
    public markSupported(): boolean;
}
