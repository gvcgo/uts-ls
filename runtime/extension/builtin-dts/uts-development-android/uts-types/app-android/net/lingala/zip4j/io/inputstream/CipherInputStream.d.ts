import LocalFileHeader from '../../../../../net/lingala/zip4j/model/LocalFileHeader';
import ZipEntryInputStream from '../../../../../net/lingala/zip4j/io/inputstream/ZipEntryInputStream';
import Class from '../../../../../java/lang/Class';
import Decrypter from '../../../../../net/lingala/zip4j/crypto/Decrypter';
import InputStream from '../../../../../java/io/InputStream';
export default class CipherInputStream<T> extends InputStream {
    public static class: Class<CipherInputStream<any>>;
    public constructor(param0: ZipEntryInputStream, param1: LocalFileHeader, param2: string[], param3: number, param4: boolean);
    protected initializeDecrypter(param0: LocalFileHeader, param1: string[], param2: boolean): Decrypter;
    public getLocalFileHeader(): LocalFileHeader;
    public read(param0: number[]): number;
    public read(): number;
    protected readRaw(param0: number[]): number;
    public close(): void;
    public getLastReadRawDataCache(): number[];
    public getDecrypter(): Decrypter;
    protected endOfEntryReached(param0: InputStream, param1: number): void;
    public read(param0: number[], param1: number, param2: number): number;
    protected getNumberOfBytesReadForThisEntry(): number;
}
