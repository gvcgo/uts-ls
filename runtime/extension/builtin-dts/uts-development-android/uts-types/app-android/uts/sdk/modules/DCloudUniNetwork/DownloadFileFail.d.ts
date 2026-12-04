import DefaultConstructorMarker from '../../../../kotlin/jvm/internal/DefaultConstructorMarker';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import Number from '../../../../java/lang/Number';
export default class DownloadFileFail extends io.dcloud.uts.UTSObject {
    public static class: Class<DownloadFileFail>;
    public constructor(param0: string, param1: Number, param2: string, param3: Object, param4: Object, param5: number, param6: DefaultConstructorMarker);
    public constructor(param0: string, param1: Number, param2: string, param3: Object | undefined, param4: Object | undefined);
    public getErrCode(): Number;
    public getCause(): Object | undefined;
    public setData(param0: Object | undefined): void;
    public setCause(param0: Object | undefined): void;
    public getData(): Object | undefined;
    public setErrCode(param0: Number): void;
    public getErrSubject(): string;
    public setErrMsg(param0: string): void;
    public setErrSubject(param0: string): void;
    public getErrMsg(): string;
}
