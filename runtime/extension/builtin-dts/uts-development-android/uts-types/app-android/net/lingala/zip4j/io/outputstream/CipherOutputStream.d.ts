import OutputStream from '../../../../../java/io/OutputStream';
import ZipParameters from '../../../../../net/lingala/zip4j/model/ZipParameters';
import ZipEntryOutputStream from '../../../../../net/lingala/zip4j/io/outputstream/ZipEntryOutputStream';
import Encrypter from '../../../../../net/lingala/zip4j/crypto/Encrypter';
import Class from '../../../../../java/lang/Class';
export default class CipherOutputStream<T> extends OutputStream {
    public static class: Class<CipherOutputStream<any>>;
    public constructor(param0: ZipEntryOutputStream, param1: ZipParameters, param2: string[], param3: boolean);
    public getNumberOfBytesWrittenForThisEntry(): number;
    public write(param0: number[]): void;
    public closeEntry(): void;
    protected initializeEncrypter(param0: OutputStream, param1: ZipParameters, param2: string[], param3: boolean): Encrypter;
    protected getEncrypter(): Encrypter;
    public close(): void;
    public write(param0: number[], param1: number, param2: number): void;
    public write(param0: number): void;
    public writeHeaders(param0: number[]): void;
}
