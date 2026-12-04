import OutputStream from '../../java/io/OutputStream';
import Writer from '../../java/io/Writer';
import Class from '../../java/lang/Class';
import Reader from '../../java/io/Reader';
import InputStream from '../../java/io/InputStream';
export default interface Clob {
    getCharacterStream(): Reader;
    getSubString(param0: number, param1: number): string;
    getCharacterStream(param0: number, param1: number): Reader;
    truncate(param0: number): void;
    free(): void;
    position(param0: string, param1: number): number;
    setAsciiStream(param0: number): OutputStream;
    getAsciiStream(): InputStream;
    setString(param0: number, param1: string): number;
    setCharacterStream(param0: number): Writer;
    position(param0: Clob, param1: number): number;
    length(): number;
    setString(param0: number, param1: string, param2: number, param3: number): number;
}
