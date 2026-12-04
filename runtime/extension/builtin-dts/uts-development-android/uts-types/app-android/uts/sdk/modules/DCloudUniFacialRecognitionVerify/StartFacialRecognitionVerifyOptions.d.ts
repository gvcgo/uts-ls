import DefaultConstructorMarker from '../../../../kotlin/jvm/internal/DefaultConstructorMarker';
import Function1 from '../../../../kotlin/jvm/functions/Function1';
import Class from '../../../../java/lang/Class';
export default class StartFacialRecognitionVerifyOptions extends io.dcloud.uts.UTSObject {
    public static class: Class<StartFacialRecognitionVerifyOptions>;
    public constructor(param0: string, param1: string, param2: string, param3: Function1<any>, param4: Function1<any>, param5: Function1<any>, param6: number, param7: DefaultConstructorMarker);
    public constructor(param0: string, param1: string, param2: string, param3: Function1<any> | undefined, param4: Function1<any> | undefined, param5: Function1<any> | undefined);
    public getScreenOrientation(): string;
    public setCertifyId(param0: string): void;
    public setComplete(param0: Function1<any> | undefined): void;
    public setScreenOrientation(param0: string): void;
    public getCertifyId(): string;
    public getFail(): Function1<any> | undefined;
    public getSuccess(): Function1<any> | undefined;
    public setProgressBarColor(param0: string): void;
    public getProgressBarColor(): string;
    public setFail(param0: Function1<any> | undefined): void;
    public getComplete(): Function1<any> | undefined;
    public setSuccess(param0: Function1<any> | undefined): void;
}
