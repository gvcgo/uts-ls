import Class from '../../../../java/lang/Class';
import Number from '../../../../java/lang/Number';
export default class WriteFileFailResult extends io.dcloud.uts.UTSObject {
    public static class: Class<WriteFileFailResult>;
    public constructor(param0: Number, param1: string, param2: string);
    public getErrCode(): Number;
    public setErrMsg(param0: string): void;
    public setErrCode(param0: Number): void;
    public getErrSubject(): string;
    public setErrSubject(param0: string): void;
    public getErrMsg(): string;
}
