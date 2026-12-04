import CipherInputStream from '../../../../../net/lingala/zip4j/io/inputstream/CipherInputStream';
import LocalFileHeader from '../../../../../net/lingala/zip4j/model/LocalFileHeader';
import ZipEntryInputStream from '../../../../../net/lingala/zip4j/io/inputstream/ZipEntryInputStream';
import Class from '../../../../../java/lang/Class';
import StandardDecrypter from '../../../../../net/lingala/zip4j/crypto/StandardDecrypter';
import Decrypter from '../../../../../net/lingala/zip4j/crypto/Decrypter';
export default class ZipStandardCipherInputStream extends CipherInputStream {
    public static class: Class<ZipStandardCipherInputStream>;
    public constructor(param0: ZipEntryInputStream, param1: LocalFileHeader, param2: string[], param3: number, param4: boolean);
    protected initializeDecrypter(param0: LocalFileHeader, param1: string[], param2: boolean): Decrypter;
    protected initializeDecrypter(param0: LocalFileHeader, param1: string[], param2: boolean): StandardDecrypter;
}
