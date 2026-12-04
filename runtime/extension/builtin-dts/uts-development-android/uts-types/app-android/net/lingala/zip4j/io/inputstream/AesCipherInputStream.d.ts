import CipherInputStream from '../../../../../net/lingala/zip4j/io/inputstream/CipherInputStream';
import AESDecrypter from '../../../../../net/lingala/zip4j/crypto/AESDecrypter';
import LocalFileHeader from '../../../../../net/lingala/zip4j/model/LocalFileHeader';
import ZipEntryInputStream from '../../../../../net/lingala/zip4j/io/inputstream/ZipEntryInputStream';
import Class from '../../../../../java/lang/Class';
import Decrypter from '../../../../../net/lingala/zip4j/crypto/Decrypter';
import InputStream from '../../../../../java/io/InputStream';
export default class AesCipherInputStream extends CipherInputStream {
    public static class: Class<AesCipherInputStream>;
    public constructor(param0: ZipEntryInputStream, param1: LocalFileHeader, param2: string[], param3: number, param4: boolean);
    protected initializeDecrypter(param0: LocalFileHeader, param1: string[], param2: boolean): Decrypter;
    public read(param0: number[]): number;
    public read(): number;
    protected readStoredMac(param0: InputStream): number[];
    protected endOfEntryReached(param0: InputStream, param1: number): void;
    protected initializeDecrypter(param0: LocalFileHeader, param1: string[], param2: boolean): AESDecrypter;
    public read(param0: number[], param1: number, param2: number): number;
}
