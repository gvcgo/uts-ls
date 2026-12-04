import Class from '../../../../java/lang/Class';
import Number from '../../../../java/lang/Number';
export default class CompressVideoSuccessCallback extends io.dcloud.uts.UTSObject {
    public static class: Class<CompressVideoSuccessCallback>;
    public constructor(param0: string, param1: Number);
    public getSize(): Number;
    public getTempFilePath(): string;
    public setSize(param0: Number): void;
    public setTempFilePath(param0: string): void;
}
