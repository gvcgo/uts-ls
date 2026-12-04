import ZipHeader from '../../../../net/lingala/zip4j/model/ZipHeader';
import Class from '../../../../java/lang/Class';
export default class Zip64EndOfCentralDirectoryLocator extends ZipHeader {
    public static class: Class<Zip64EndOfCentralDirectoryLocator>;
    public constructor();
    public setNumberOfDiskStartOfZip64EndOfCentralDirectoryRecord(param0: number): void;
    public getTotalNumberOfDiscs(): number;
    public getNumberOfDiskStartOfZip64EndOfCentralDirectoryRecord(): number;
    public setOffsetZip64EndOfCentralDirectoryRecord(param0: number): void;
    public getOffsetZip64EndOfCentralDirectoryRecord(): number;
    public setTotalNumberOfDiscs(param0: number): void;
}
