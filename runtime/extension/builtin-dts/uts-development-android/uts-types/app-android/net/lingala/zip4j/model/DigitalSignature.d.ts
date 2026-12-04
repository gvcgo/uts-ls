import ZipHeader from '../../../../net/lingala/zip4j/model/ZipHeader';
import Class from '../../../../java/lang/Class';
export default class DigitalSignature extends ZipHeader {
    public static class: Class<DigitalSignature>;
    public constructor();
    public getSizeOfData(): number;
    public setSignatureData(param0: string): void;
    public setSizeOfData(param0: number): void;
    public getSignatureData(): string;
}
