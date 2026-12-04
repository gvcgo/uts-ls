import ZipHeader from '../../../../net/lingala/zip4j/model/ZipHeader';
import Class from '../../../../java/lang/Class';
export default class DataDescriptor extends ZipHeader {
    public static class: Class<DataDescriptor>;
    public constructor();
    public setCrc(param0: number): void;
    public setUncompressedSize(param0: number): void;
    public getUncompressedSize(): number;
    public setCompressedSize(param0: number): void;
    public getCompressedSize(): number;
    public getCrc(): number;
}
