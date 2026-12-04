import Class from '../../../java/lang/Class';
import Reader from '../../../java/io/Reader';
import InputStream from '../../../java/io/InputStream';
export default class InputSource {
    public static class: Class<InputSource>;
    public constructor(param0: Reader);
    public constructor();
    public constructor(param0: InputStream);
    public constructor(param0: string);
    public getCharacterStream(): Reader;
    public setCharacterStream(param0: Reader): void;
    public setByteStream(param0: InputStream): void;
    public getPublicId(): string;
    public getByteStream(): InputStream;
    public setPublicId(param0: string): void;
    public getEncoding(): string;
    public setEncoding(param0: string): void;
    public getSystemId(): string;
    public setSystemId(param0: string): void;
}
