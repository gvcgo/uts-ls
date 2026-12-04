import DefaultConstructorMarker from '../../../../kotlin/jvm/internal/DefaultConstructorMarker';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import Number from '../../../../java/lang/Number';
export default class StartFacialRecognitionVerifySuccess extends io.dcloud.uts.UTSObject {
    public static class: Class<StartFacialRecognitionVerifySuccess>;
    public constructor(param0: Number, param1: string, param2: string, param3: Object, param4: number, param5: DefaultConstructorMarker);
    public constructor(param0: Number, param1: string, param2: string, param3: Object | undefined);
    public getErrCode(): Number;
    public getCause(): Object | undefined;
    public setCause(param0: Object | undefined): void;
    public setErrCode(param0: Number): void;
    public getErrSubject(): string;
    public setErrMsg(param0: string): void;
    public setErrSubject(param0: string): void;
    public getErrMsg(): string;
}
