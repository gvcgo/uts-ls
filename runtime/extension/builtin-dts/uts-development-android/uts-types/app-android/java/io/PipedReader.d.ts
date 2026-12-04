import CharBuffer from '../../java/nio/CharBuffer';
import Class from '../../java/lang/Class';
import Reader from '../../java/io/Reader';
import PipedWriter from '../../java/io/PipedWriter';
export default class PipedReader extends Reader {
    public static class: Class<PipedReader>;
    public constructor(param0: number);
    public constructor(param0: PipedWriter);
    public constructor();
    public constructor(param0: PipedWriter, param1: number);
    public connect(param0: PipedWriter): void;
    public ready(): boolean;
    public read(param0: CharBuffer): number;
    public read(param0: string[]): number;
    public read(): number;
    public read(param0: string[], param1: number, param2: number): number;
    public close(): void;
}
