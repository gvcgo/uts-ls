import DefaultConstructorMarker from '../../../../kotlin/jvm/internal/DefaultConstructorMarker';
import Function1 from '../../../../kotlin/jvm/functions/Function1';
import Class from '../../../../java/lang/Class';
export default class WriteFileOptions extends io.dcloud.uts.UTSObject {
    public static class: Class<WriteFileOptions>;
    public constructor(param0: string, param1: string, param2: Function1<any>, param3: Function1<any>, param4: Function1<any>, param5: number, param6: DefaultConstructorMarker);
    public constructor(param0: string, param1: string, param2: Function1<any> | undefined, param3: Function1<any> | undefined, param4: Function1<any> | undefined);
    public getData(): string;
    public setData(param0: string): void;
    public setComplete(param0: Function1<any> | undefined): void;
    public setFilePath(param0: string): void;
    public getFilePath(): string;
    public getFail(): Function1<any> | undefined;
    public getSuccess(): Function1<any> | undefined;
    public setFail(param0: Function1<any> | undefined): void;
    public getComplete(): Function1<any> | undefined;
    public setSuccess(param0: Function1<any> | undefined): void;
}
