import OutputStream from '../../../../../java/io/OutputStream';
import ZipParameters from '../../../../../net/lingala/zip4j/model/ZipParameters';
import ZipEntryOutputStream from '../../../../../net/lingala/zip4j/io/outputstream/ZipEntryOutputStream';
import Encrypter from '../../../../../net/lingala/zip4j/crypto/Encrypter';
import CipherOutputStream from '../../../../../net/lingala/zip4j/io/outputstream/CipherOutputStream';
import StandardEncrypter from '../../../../../net/lingala/zip4j/crypto/StandardEncrypter';
import Class from '../../../../../java/lang/Class';
export default class ZipStandardCipherOutputStream extends CipherOutputStream {
    public static class: Class<ZipStandardCipherOutputStream>;
    public constructor(param0: ZipEntryOutputStream, param1: ZipParameters, param2: string[], param3: boolean);
    protected initializeEncrypter(param0: OutputStream, param1: ZipParameters, param2: string[], param3: boolean): StandardEncrypter;
    public write(param0: number[]): void;
    protected initializeEncrypter(param0: OutputStream, param1: ZipParameters, param2: string[], param3: boolean): Encrypter;
    public write(param0: number[], param1: number, param2: number): void;
    public write(param0: number): void;
}
