import DefaultConstructorMarker from '../../../../kotlin/jvm/internal/DefaultConstructorMarker';
import Object from '../../../../java/lang/Object';
import Function1 from '../../../../kotlin/jvm/functions/Function1';
import Class from '../../../../java/lang/Class';
export default class SetStorageOptions extends io.dcloud.uts.UTSObject {
    public static class: Class<SetStorageOptions>;
    public constructor(param0: string, param1: Object, param2: Function1<any>, param3: Function1<any>, param4: Function1<any>, param5: number, param6: DefaultConstructorMarker);
    public constructor(param0: string, param1: Object, param2: Function1<any> | undefined, param3: Function1<any> | undefined, param4: Function1<any> | undefined);
    public setData(param0: Object): void;
    public getKey(): string;
    public getData(): Object;
    public setKey(param0: string): void;
    public setComplete(param0: Function1<any> | undefined): void;
    public getFail(): Function1<any> | undefined;
    public getSuccess(): Function1<any> | undefined;
    public setFail(param0: Function1<any> | undefined): void;
    public getComplete(): Function1<any> | undefined;
    public setSuccess(param0: Function1<any> | undefined): void;
}
