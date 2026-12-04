import DefaultConstructorMarker from '../../../../kotlin/jvm/internal/DefaultConstructorMarker';
import Boolean from '../../../../java/lang/Boolean';
import Function1 from '../../../../kotlin/jvm/functions/Function1';
import Class from '../../../../java/lang/Class';
export default class ShowLoadingOptions extends io.dcloud.uts.UTSObject {
    public static class: Class<ShowLoadingOptions>;
    public constructor(param0: string, param1: Boolean, param2: Function1<any>, param3: Function1<any>, param4: Function1<any>, param5: number, param6: DefaultConstructorMarker);
    public constructor(param0: string, param1: Boolean | undefined, param2: Function1<any> | undefined, param3: Function1<any> | undefined, param4: Function1<any> | undefined);
    public setMask(param0: Boolean | undefined): void;
    public setComplete(param0: Function1<any> | undefined): void;
    public setTitle(param0: string): void;
    public getFail(): Function1<any> | undefined;
    public getSuccess(): Function1<any> | undefined;
    public getTitle(): string;
    public getMask(): Boolean | undefined;
    public setFail(param0: Function1<any> | undefined): void;
    public getComplete(): Function1<any> | undefined;
    public setSuccess(param0: Function1<any> | undefined): void;
}
