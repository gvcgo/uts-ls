import AbstractFileHeader from '../../../../net/lingala/zip4j/model/AbstractFileHeader';
import Class from '../../../../java/lang/Class';
export default class LocalFileHeader extends AbstractFileHeader {
    public static class: Class<LocalFileHeader>;
    public constructor();
    public getOffsetStartOfData(): number;
    public setExtraField(param0: number[]): void;
    public isWriteCompressedSizeInZip64ExtraRecord(): boolean;
    public setWriteCompressedSizeInZip64ExtraRecord(param0: boolean): void;
    public getExtraField(): number[];
    public setOffsetStartOfData(param0: number): void;
}
