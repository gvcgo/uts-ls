import DefaultConstructorMarker from '../../../../kotlin/jvm/internal/DefaultConstructorMarker';
import Function1 from '../../../../kotlin/jvm/functions/Function1';
import Class from '../../../../java/lang/Class';
export default class ConnectSocketOptions extends io.dcloud.uts.UTSObject {
    public static class: Class<ConnectSocketOptions>;
    public constructor(param0: string, param1: io.dcloud.uts.UTSJSONObject, param2: io.dcloud.uts.UTSArray, param3: Function1<any>, param4: Function1<any>, param5: Function1<any>, param6: number, param7: DefaultConstructorMarker);
    public constructor(param0: string, param1: io.dcloud.uts.UTSJSONObject | undefined, param2: io.dcloud.uts.UTSArray | undefined, param3: Function1<any> | undefined, param4: Function1<any> | undefined, param5: Function1<any> | undefined);
    public setHeader(param0: io.dcloud.uts.UTSJSONObject | undefined): void;
    public setUrl(param0: string): void;
    public setProtocols(param0: io.dcloud.uts.UTSArray | undefined): void;
    public getUrl(): string;
    public setComplete(param0: Function1<any> | undefined): void;
    public getProtocols(): io.dcloud.uts.UTSArray | undefined;
    public getFail(): Function1<any> | undefined;
    public getHeader(): io.dcloud.uts.UTSJSONObject | undefined;
    public getSuccess(): Function1<any> | undefined;
    public setFail(param0: Function1<any> | undefined): void;
    public getComplete(): Function1<any> | undefined;
    public setSuccess(param0: Function1<any> | undefined): void;
}
