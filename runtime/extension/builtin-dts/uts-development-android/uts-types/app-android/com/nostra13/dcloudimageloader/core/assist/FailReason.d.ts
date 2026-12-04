import Throwable from '../../../../../java/lang/Throwable';
import Class from '../../../../../java/lang/Class';
import { FailType } from '../../../../../com/nostra13/dcloudimageloader/core/assist/FailReason/FailType';
export default class FailReason {
    public static class: Class<FailReason>;
    static FailType: typeof FailType;
    public constructor(param0: FailType, param1: Throwable);
    public getType(): FailType;
    public getCause(): Throwable;
}
