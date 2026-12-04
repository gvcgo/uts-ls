import ZipHeader from '../../../../net/lingala/zip4j/model/ZipHeader';
import Class from '../../../../java/lang/Class';
export default class ArchiveExtraDataRecord extends ZipHeader {
    public static class: Class<ArchiveExtraDataRecord>;
    public constructor();
    public setExtraFieldData(param0: string): void;
    public getExtraFieldData(): string;
    public getExtraFieldLength(): number;
    public setExtraFieldLength(param0: number): void;
}
