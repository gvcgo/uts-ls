import DefaultConstructorMarker from '../../../../kotlin/jvm/internal/DefaultConstructorMarker';
import Function1 from '../../../../kotlin/jvm/functions/Function1';
import Class from '../../../../java/lang/Class';
import Number from '../../../../java/lang/Number';
export default class CompressVideoOptions extends io.dcloud.uts.UTSObject {
    public static class: Class<CompressVideoOptions>;
    public constructor(param0: string, param1: string, param2: Number, param3: Number, param4: Number, param5: Function1<any>, param6: Function1<any>, param7: Function1<any>, param8: number, param9: DefaultConstructorMarker);
    public constructor(param0: string, param1: string, param2: Number | undefined, param3: Number | undefined, param4: Number | undefined, param5: Function1<any> | undefined, param6: Function1<any> | undefined, param7: Function1<any> | undefined);
    public setBitrate(param0: Number | undefined): void;
    public getResolution(): Number | undefined;
    public getFail(): Function1<any> | undefined;
    public getSuccess(): Function1<any> | undefined;
    public setFps(param0: Number | undefined): void;
    public setSuccess(param0: Function1<any> | undefined): void;
    public getFps(): Number | undefined;
    public getBitrate(): Number | undefined;
    public getQuality(): string;
    public setSrc(param0: string): void;
    public setQuality(param0: string): void;
    public setComplete(param0: Function1<any> | undefined): void;
    public getSrc(): string;
    public setResolution(param0: Number | undefined): void;
    public setFail(param0: Function1<any> | undefined): void;
    public getComplete(): Function1<any> | undefined;
}
