import DefaultConstructorMarker from '../../../../kotlin/jvm/internal/DefaultConstructorMarker';
import Function1 from '../../../../kotlin/jvm/functions/Function1';
import Class from '../../../../java/lang/Class';
import Number from '../../../../java/lang/Number';
export default class DownloadFileOptions extends io.dcloud.uts.UTSObject {
    public static class: Class<DownloadFileOptions>;
    public constructor(param0: string, param1: io.dcloud.uts.UTSJSONObject, param2: Number, param3: Function1<any>, param4: Function1<any>, param5: Function1<any>, param6: number, param7: DefaultConstructorMarker);
    public constructor(param0: string, param1: io.dcloud.uts.UTSJSONObject | undefined, param2: Number | undefined, param3: Function1<any> | undefined, param4: Function1<any> | undefined, param5: Function1<any> | undefined);
    public setHeader(param0: io.dcloud.uts.UTSJSONObject | undefined): void;
    public getTimeout(): Number | undefined;
    public setUrl(param0: string): void;
    public getUrl(): string;
    public setComplete(param0: Function1<any> | undefined): void;
    public setTimeout(param0: Number | undefined): void;
    public getFail(): Function1<any> | undefined;
    public getHeader(): io.dcloud.uts.UTSJSONObject | undefined;
    public getSuccess(): Function1<any> | undefined;
    public setFail(param0: Function1<any> | undefined): void;
    public getComplete(): Function1<any> | undefined;
    public setSuccess(param0: Function1<any> | undefined): void;
}
