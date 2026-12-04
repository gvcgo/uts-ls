import CharBuffer from '../../java/nio/CharBuffer';
import Class from '../../java/lang/Class';
import FilterReader from '../../java/io/FilterReader';
import Reader from '../../java/io/Reader';
export default class PushbackReader extends FilterReader {
    public static class: Class<PushbackReader>;
    public constructor(param0: Reader);
    public constructor(param0: Reader, param1: number);
    public ready(): boolean;
    public read(param0: CharBuffer): number;
    public read(param0: string[]): number;
    public read(): number;
    public unread(param0: string[], param1: number, param2: number): void;
    public skip(param0: number): number;
    public close(): void;
    public unread(param0: string[]): void;
    public mark(param0: number): void;
    public read(param0: string[], param1: number, param2: number): number;
    public reset(): void;
    public markSupported(): boolean;
    public unread(param0: number): void;
}
