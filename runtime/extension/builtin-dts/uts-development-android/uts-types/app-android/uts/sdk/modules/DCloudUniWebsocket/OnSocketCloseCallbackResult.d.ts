import Class from '../../../../java/lang/Class';
import Number from '../../../../java/lang/Number';
export default class OnSocketCloseCallbackResult extends io.dcloud.uts.UTSObject {
    public static class: Class<OnSocketCloseCallbackResult>;
    public constructor(param0: Number, param1: string);
    public setCode(param0: Number): void;
    public getReason(): string;
    public setReason(param0: string): void;
    public getCode(): Number;
}
