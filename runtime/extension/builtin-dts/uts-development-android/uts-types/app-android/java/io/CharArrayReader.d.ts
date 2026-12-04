import CharBuffer from '../../java/nio/CharBuffer';
import Class from '../../java/lang/Class';
import Reader from '../../java/io/Reader';
export default class CharArrayReader extends Reader {
    public static class: Class<CharArrayReader>;
    protected markedPos: number;
    protected pos: number;
    protected buf: string[];
    protected count: number;
    public constructor(param0: string[]);
    public constructor(param0: string[], param1: number, param2: number);
    public ready(): boolean;
    public read(param0: CharBuffer): number;
    public read(param0: string[]): number;
    public read(): number;
    public skip(param0: number): number;
    public close(): void;
    public mark(param0: number): void;
    public read(param0: string[], param1: number, param2: number): number;
    public reset(): void;
    public markSupported(): boolean;
}
