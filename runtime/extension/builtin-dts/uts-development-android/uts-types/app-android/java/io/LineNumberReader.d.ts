import CharBuffer from '../../java/nio/CharBuffer';
import Class from '../../java/lang/Class';
import Reader from '../../java/io/Reader';
import BufferedReader from '../../java/io/BufferedReader';
export default class LineNumberReader extends BufferedReader {
    public static class: Class<LineNumberReader>;
    public constructor(param0: Reader);
    public constructor(param0: Reader, param1: number);
    public mark(param0: number): void;
    public read(param0: CharBuffer): number;
    public read(param0: string[]): number;
    public read(): number;
    public skip(param0: number): number;
    public read(param0: string[], param1: number, param2: number): number;
    public setLineNumber(param0: number): void;
    public readLine(): string;
    public reset(): void;
    public getLineNumber(): number;
}
