import Class from '../../../../java/lang/Class';
import Number from '../../../../java/lang/Number';
export default class OnProgressDownloadResult extends io.dcloud.uts.UTSObject {
    public static class: Class<OnProgressDownloadResult>;
    public constructor(param0: Number, param1: Number, param2: Number);
    public setProgress(param0: Number): void;
    public getProgress(): Number;
    public getTotalBytesExpectedToWrite(): Number;
    public setTotalBytesExpectedToWrite(param0: Number): void;
    public getTotalBytesWritten(): Number;
    public setTotalBytesWritten(param0: Number): void;
}
