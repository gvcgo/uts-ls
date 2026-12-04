import Stream from '../../java/util/stream/Stream';
import CharBuffer from '../../java/nio/CharBuffer';
import Class from '../../java/lang/Class';
import Reader from '../../java/io/Reader';
export default class BufferedReader extends Reader {
    public static class: Class<BufferedReader>;
    public constructor(param0: Reader);
    public constructor(param0: Reader, param1: number);
    public ready(): boolean;
    public read(param0: CharBuffer): number;
    public read(param0: string[]): number;
    public read(): number;
    public skip(param0: number): number;
    public lines(): Stream<any>;
    public readLine(): string;
    public close(): void;
    public mark(param0: number): void;
    public read(param0: string[], param1: number, param2: number): number;
    public reset(): void;
    public markSupported(): boolean;
}
