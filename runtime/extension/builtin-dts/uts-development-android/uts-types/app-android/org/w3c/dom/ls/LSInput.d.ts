import Class from '../../../../java/lang/Class';
import Reader from '../../../../java/io/Reader';
import InputStream from '../../../../java/io/InputStream';
export default interface LSInput {
    getCharacterStream(): Reader;
    setCharacterStream(param0: Reader): void;
    setByteStream(param0: InputStream): void;
    getCertifiedText(): boolean;
    getByteStream(): InputStream;
    getPublicId(): string;
    setPublicId(param0: string): void;
    setBaseURI(param0: string): void;
    getEncoding(): string;
    getBaseURI(): string;
    setStringData(param0: string): void;
    getStringData(): string;
    setEncoding(param0: string): void;
    setCertifiedText(param0: boolean): void;
    getSystemId(): string;
    setSystemId(param0: string): void;
}
