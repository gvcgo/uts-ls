import ZipEntryInputStream from '../../../../../net/lingala/zip4j/io/inputstream/ZipEntryInputStream';
import LocalFileHeader from '../../../../../net/lingala/zip4j/model/LocalFileHeader';
import CipherInputStream from '../../../../../net/lingala/zip4j/io/inputstream/CipherInputStream';
import Class from '../../../../../java/lang/Class';
import Decrypter from '../../../../../net/lingala/zip4j/crypto/Decrypter';
import NoDecrypter from '../../../../../net/lingala/zip4j/io/inputstream/NoCipherInputStream/NoDecrypter';
export default class NoCipherInputStream extends CipherInputStream {
    public static class: Class<NoCipherInputStream>;
    public constructor(param0: ZipEntryInputStream, param1: LocalFileHeader, param2: string[], param3: number);
    protected initializeDecrypter(param0: LocalFileHeader, param1: string[], param2: boolean): Decrypter;
    protected initializeDecrypter(param0: LocalFileHeader, param1: string[], param2: boolean): NoDecrypter;
}
