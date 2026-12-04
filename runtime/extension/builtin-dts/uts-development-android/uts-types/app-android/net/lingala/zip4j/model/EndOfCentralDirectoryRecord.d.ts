import ZipHeader from '../../../../net/lingala/zip4j/model/ZipHeader';
import Class from '../../../../java/lang/Class';
export default class EndOfCentralDirectoryRecord extends ZipHeader {
    public static class: Class<EndOfCentralDirectoryRecord>;
    public constructor();
    public getTotalNumberOfEntriesInCentralDirectoryOnThisDisk(): number;
    public getComment(): string;
    public getNumberOfThisDisk(): number;
    public setNumberOfThisDiskStartOfCentralDir(param0: number): void;
    public setNumberOfThisDisk(param0: number): void;
    public getOffsetOfStartOfCentralDirectory(): number;
    public setOffsetOfEndOfCentralDirectory(param0: number): void;
    public getTotalNumberOfEntriesInCentralDirectory(): number;
    public setTotalNumberOfEntriesInCentralDirectoryOnThisDisk(param0: number): void;
    public getNumberOfThisDiskStartOfCentralDir(): number;
    public setOffsetOfStartOfCentralDirectory(param0: number): void;
    public getOffsetOfEndOfCentralDirectory(): number;
    public setComment(param0: string): void;
    public setTotalNumberOfEntriesInCentralDirectory(param0: number): void;
    public getSizeOfCentralDirectory(): number;
    public setSizeOfCentralDirectory(param0: number): void;
}
