import Class from '../../../../java/lang/Class';
import Number from '../../../../java/lang/Number';
export default class OnProgressUpdateResult extends io.dcloud.uts.UTSObject {
    public static class: Class<OnProgressUpdateResult>;
    public constructor(param0: Number, param1: Number, param2: Number);
    public setTotalBytesSent(param0: Number): void;
    public setProgress(param0: Number): void;
    public getProgress(): Number;
    public getTotalBytesSent(): Number;
    public getTotalBytesExpectedToSend(): Number;
    public setTotalBytesExpectedToSend(param0: Number): void;
}
