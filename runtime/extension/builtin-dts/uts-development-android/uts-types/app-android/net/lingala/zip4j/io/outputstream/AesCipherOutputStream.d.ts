import OutputStream from '../../../../../java/io/OutputStream';
import ZipParameters from '../../../../../net/lingala/zip4j/model/ZipParameters';
import ZipEntryOutputStream from '../../../../../net/lingala/zip4j/io/outputstream/ZipEntryOutputStream';
import AESEncrypter from '../../../../../net/lingala/zip4j/crypto/AESEncrypter';
import Encrypter from '../../../../../net/lingala/zip4j/crypto/Encrypter';
import CipherOutputStream from '../../../../../net/lingala/zip4j/io/outputstream/CipherOutputStream';
import Class from '../../../../../java/lang/Class';
export default class AesCipherOutputStream extends CipherOutputStream {
    public static class: Class<AesCipherOutputStream>;
    public constructor(param0: ZipEntryOutputStream, param1: ZipParameters, param2: string[], param3: boolean);
    public write(param0: number[]): void;
    protected initializeEncrypter(param0: OutputStream, param1: ZipParameters, param2: string[], param3: boolean): AESEncrypter;
    public closeEntry(): void;
    protected initializeEncrypter(param0: OutputStream, param1: ZipParameters, param2: string[], param3: boolean): Encrypter;
    public write(param0: number[], param1: number, param2: number): void;
    public write(param0: number): void;
}
