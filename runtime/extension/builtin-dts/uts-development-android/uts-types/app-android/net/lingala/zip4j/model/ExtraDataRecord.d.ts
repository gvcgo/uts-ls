import ZipHeader from '../../../../net/lingala/zip4j/model/ZipHeader';
import Class from '../../../../java/lang/Class';
export default class ExtraDataRecord extends ZipHeader {
    public static class: Class<ExtraDataRecord>;
    public constructor();
    public getSizeOfData(): number;
    public setHeader(param0: number): void;
    public getHeader(): number;
    public setSizeOfData(param0: number): void;
    public getData(): number[];
    public setData(param0: number[]): void;
}
