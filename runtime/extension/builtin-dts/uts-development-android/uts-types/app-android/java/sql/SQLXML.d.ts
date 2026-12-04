import OutputStream from '../../java/io/OutputStream';
import Writer from '../../java/io/Writer';
import Class from '../../java/lang/Class';
import Result from '../../javax/xml/transform/Result';
import Reader from '../../java/io/Reader';
import Source from '../../javax/xml/transform/Source';
import InputStream from '../../java/io/InputStream';
export default interface SQLXML {
    getCharacterStream(): Reader;
    getSource<T>(param0: Class<any>): Source;
    setBinaryStream(): OutputStream;
    setString(param0: string): void;
    free(): void;
    setCharacterStream(): Writer;
    getBinaryStream(): InputStream;
    getString(): string;
    setResult<T>(param0: Class<any>): Result;
}
