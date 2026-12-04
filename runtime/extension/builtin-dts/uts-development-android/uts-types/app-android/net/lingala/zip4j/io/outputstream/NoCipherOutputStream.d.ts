import Encrypter from '../../../../../net/lingala/zip4j/crypto/Encrypter';
import OutputStream from '../../../../../java/io/OutputStream';
import ZipParameters from '../../../../../net/lingala/zip4j/model/ZipParameters';
import CipherOutputStream from '../../../../../net/lingala/zip4j/io/outputstream/CipherOutputStream';
import NoEncrypter from '../../../../../net/lingala/zip4j/io/outputstream/NoCipherOutputStream/NoEncrypter';
import ZipEntryOutputStream from '../../../../../net/lingala/zip4j/io/outputstream/ZipEntryOutputStream';
import Class from '../../../../../java/lang/Class';
export default class NoCipherOutputStream extends CipherOutputStream {
    public static class: Class<NoCipherOutputStream>;
    public constructor(param0: ZipEntryOutputStream, param1: ZipParameters, param2: string[]);
    protected initializeEncrypter(param0: OutputStream, param1: ZipParameters, param2: string[], param3: boolean): Encrypter;
    protected initializeEncrypter(param0: OutputStream, param1: ZipParameters, param2: string[], param3: boolean): NoEncrypter;
}
