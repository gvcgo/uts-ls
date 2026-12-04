import OutputStream from '../../java/io/OutputStream';
import Charset from '../../java/nio/charset/Charset';
import CharsetEncoder from '../../java/nio/charset/CharsetEncoder';
import Writer from '../../java/io/Writer';
import Class from '../../java/lang/Class';
export default class OutputStreamWriter extends Writer {
    public static class: Class<OutputStreamWriter>;
    public constructor(param0: OutputStream);
    public constructor(param0: OutputStream, param1: Charset);
    public constructor(param0: OutputStream, param1: string);
    public constructor(param0: OutputStream, param1: CharsetEncoder);
    public write(param0: string): void;
    public getEncoding(): string;
    public flush(): void;
    public write(param0: string[]): void;
    public write(param0: string, param1: number, param2: number): void;
    public close(): void;
    public write(param0: number): void;
    public write(param0: string[], param1: number, param2: number): void;
}
