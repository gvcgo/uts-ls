import OutputStream from '../../../../java/io/OutputStream';
import Writer from '../../../../java/io/Writer';
import Class from '../../../../java/lang/Class';
export default interface LSOutput {
    getEncoding(): string;
    getByteStream(): OutputStream;
    setEncoding(param0: string): void;
    getCharacterStream(): Writer;
    getSystemId(): string;
    setByteStream(param0: OutputStream): void;
    setSystemId(param0: string): void;
    setCharacterStream(param0: Writer): void;
}
