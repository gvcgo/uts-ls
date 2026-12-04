import CharBuffer from '../../java/nio/CharBuffer';
import Closeable from '../../java/io/Closeable';
import Readable from '../../java/lang/Readable';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class Reader implements Readable, Closeable {
    public static class: Class<Reader>;
    protected lock: Object;
    protected constructor(param0: Object);
    protected constructor();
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
