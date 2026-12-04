import ZipHeader from '../../../../net/lingala/zip4j/model/ZipHeader';
import { CompressionMethod } from '../../../../net/lingala/zip4j/model/enums/CompressionMethod';
import Class from '../../../../java/lang/Class';
import { AesVersion } from '../../../../net/lingala/zip4j/model/enums/AesVersion';
import { AesKeyStrength } from '../../../../net/lingala/zip4j/model/enums/AesKeyStrength';
export default class AESExtraDataRecord extends ZipHeader {
    public static class: Class<AESExtraDataRecord>;
    public constructor();
    public setAesVersion(param0: AesVersion): void;
    public getCompressionMethod(): CompressionMethod;
    public setCompressionMethod(param0: CompressionMethod): void;
    public getDataSize(): number;
    public getAesKeyStrength(): AesKeyStrength;
    public setVendorID(param0: string): void;
    public getAesVersion(): AesVersion;
    public getVendorID(): string;
    public setAesKeyStrength(param0: AesKeyStrength): void;
    public setDataSize(param0: number): void;
}
