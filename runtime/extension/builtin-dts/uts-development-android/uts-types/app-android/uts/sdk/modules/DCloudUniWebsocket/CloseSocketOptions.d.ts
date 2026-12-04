import DefaultConstructorMarker from '../../../../kotlin/jvm/internal/DefaultConstructorMarker';
import Function1 from '../../../../kotlin/jvm/functions/Function1';
import Class from '../../../../java/lang/Class';
import Number from '../../../../java/lang/Number';
export default class CloseSocketOptions extends io.dcloud.uts.UTSObject {
    public static class: Class<CloseSocketOptions>;
    public constructor(param0: Number | undefined, param1: string, param2: Function1<any> | undefined, param3: Function1<any> | undefined, param4: Function1<any> | undefined);
    public constructor(param0: Number, param1: string, param2: Function1<any>, param3: Function1<any>, param4: Function1<any>, param5: number, param6: DefaultConstructorMarker);
    public constructor();
    public setCode(param0: Number | undefined): void;
    public getReason(): string;
    public setReason(param0: string): void;
    public setComplete(param0: Function1<any> | undefined): void;
    public getFail(): Function1<any> | undefined;
    public getSuccess(): Function1<any> | undefined;
    public getCode(): Number | undefined;
    public setFail(param0: Function1<any> | undefined): void;
    public getComplete(): Function1<any> | undefined;
    public setSuccess(param0: Function1<any> | undefined): void;
}
