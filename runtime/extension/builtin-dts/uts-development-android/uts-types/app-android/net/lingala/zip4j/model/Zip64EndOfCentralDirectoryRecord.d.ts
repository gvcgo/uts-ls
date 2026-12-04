import ZipHeader from '../../../../net/lingala/zip4j/model/ZipHeader';
import Class from '../../../../java/lang/Class';
export default class Zip64EndOfCentralDirectoryRecord extends ZipHeader {
    public static class: Class<Zip64EndOfCentralDirectoryRecord>;
    public constructor();
    public setExtensibleDataSector(param0: number[]): void;
    public getTotalNumberOfEntriesInCentralDirectoryOnThisDisk(): number;
    public setOffsetStartCentralDirectoryWRTStartDiskNumber(param0: number): void;
    public getSizeOfZip64EndCentralDirectoryRecord(): number;
    public getNumberOfThisDisk(): number;
    public setNumberOfThisDisk(param0: number): void;
    public getOffsetStartCentralDirectoryWRTStartDiskNumber(): number;
    public setNumberOfThisDiskStartOfCentralDirectory(param0: number): void;
    public getTotalNumberOfEntriesInCentralDirectory(): number;
    public setTotalNumberOfEntriesInCentralDirectoryOnThisDisk(param0: number): void;
    public setVersionNeededToExtract(param0: number): void;
    public getExtensibleDataSector(): number[];
    public setVersionMadeBy(param0: number): void;
    public getVersionNeededToExtract(): number;
    public getVersionMadeBy(): number;
    public getNumberOfThisDiskStartOfCentralDirectory(): number;
    public setTotalNumberOfEntriesInCentralDirectory(param0: number): void;
    public setSizeOfZip64EndCentralDirectoryRecord(param0: number): void;
    public getSizeOfCentralDirectory(): number;
    public setSizeOfCentralDirectory(param0: number): void;
}
