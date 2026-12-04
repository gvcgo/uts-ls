import Charset from '../../java/nio/charset/Charset';
import CharBuffer from '../../java/nio/CharBuffer';
import Class from '../../java/lang/Class';
import CharsetDecoder from '../../java/nio/charset/CharsetDecoder';
import Reader from '../../java/io/Reader';
import InputStream from '../../java/io/InputStream';
export default class InputStreamReader extends Reader {
    public static class: Class<InputStreamReader>;
    public constructor(param0: InputStream);
    public constructor(param0: InputStream, param1: string);
    public constructor(param0: InputStream, param1: CharsetDecoder);
    public constructor(param0: InputStream, param1: Charset);
    public ready(): boolean;
    public getEncoding(): string;
    public read(param0: CharBuffer): number;
    public read(param0: string[]): number;
    public read(): number;
    public read(param0: string[], param1: number, param2: number): number;
    public close(): void;
}
