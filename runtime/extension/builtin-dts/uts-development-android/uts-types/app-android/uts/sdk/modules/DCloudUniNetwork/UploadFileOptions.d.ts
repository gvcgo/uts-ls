import DefaultConstructorMarker from '../../../../kotlin/jvm/internal/DefaultConstructorMarker';
import Function1 from '../../../../kotlin/jvm/functions/Function1';
import Class from '../../../../java/lang/Class';
import Number from '../../../../java/lang/Number';
export default class UploadFileOptions extends io.dcloud.uts.UTSObject {
    public static class: Class<UploadFileOptions>;
    public constructor(param0: string, param1: string, param2: string, param3: io.dcloud.uts.UTSArray | undefined, param4: io.dcloud.uts.UTSJSONObject | undefined, param5: io.dcloud.uts.UTSJSONObject | undefined, param6: Number | undefined, param7: Function1<any> | undefined, param8: Function1<any> | undefined, param9: Function1<any> | undefined);
    public constructor(param0: string, param1: string, param2: string, param3: io.dcloud.uts.UTSArray, param4: io.dcloud.uts.UTSJSONObject, param5: io.dcloud.uts.UTSJSONObject, param6: Number, param7: Function1<any>, param8: Function1<any>, param9: Function1<any>, param10: number, param11: DefaultConstructorMarker);
    public setHeader(param0: io.dcloud.uts.UTSJSONObject | undefined): void;
    public getFiles(): io.dcloud.uts.UTSArray | undefined;
    public getTimeout(): Number | undefined;
    public setUrl(param0: string): void;
    public setFilePath(param0: string): void;
    public getFilePath(): string;
    public setName(param0: string): void;
    public setTimeout(param0: Number | undefined): void;
    public getFail(): Function1<any> | undefined;
    public setFiles(param0: io.dcloud.uts.UTSArray | undefined): void;
    public getSuccess(): Function1<any> | undefined;
    public getFormData(): io.dcloud.uts.UTSJSONObject | undefined;
    public setFormData(param0: io.dcloud.uts.UTSJSONObject | undefined): void;
    public setSuccess(param0: Function1<any> | undefined): void;
    public getName(): string;
    public getUrl(): string;
    public setComplete(param0: Function1<any> | undefined): void;
    public getHeader(): io.dcloud.uts.UTSJSONObject | undefined;
    public setFail(param0: Function1<any> | undefined): void;
    public getComplete(): Function1<any> | undefined;
}
