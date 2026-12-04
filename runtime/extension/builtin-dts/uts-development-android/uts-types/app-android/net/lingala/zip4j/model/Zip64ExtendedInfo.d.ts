import ZipHeader from '../../../../net/lingala/zip4j/model/ZipHeader';
import Class from '../../../../java/lang/Class';
export default class Zip64ExtendedInfo extends ZipHeader {
    public static class: Class<Zip64ExtendedInfo>;
    public constructor();
    public setSize(param0: number): void;
    public getDiskNumberStart(): number;
    public setDiskNumberStart(param0: number): void;
    public setCompressedSize(param0: number): void;
    public setOffsetLocalHeader(param0: number): void;
    public getCompressedSize(): number;
    public getOffsetLocalHeader(): number;
    public getSize(): number;
    public setUncompressedSize(param0: number): void;
    public getUncompressedSize(): number;
}
