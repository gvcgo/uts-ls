import DefaultConstructorMarker from '../../../../kotlin/jvm/internal/DefaultConstructorMarker';
import Boolean from '../../../../java/lang/Boolean';
import Function1 from '../../../../kotlin/jvm/functions/Function1';
import Class from '../../../../java/lang/Class';
import Number from '../../../../java/lang/Number';
export default class ChooseVideoOptions extends io.dcloud.uts.UTSObject {
    public static class: Class<ChooseVideoOptions>;
    public constructor(param0: io.dcloud.uts.UTSArray | undefined, param1: Boolean | undefined, param2: Number | undefined, param3: string, param4: io.dcloud.uts.UTSArray | undefined, param5: Function1<any> | undefined, param6: Function1<any> | undefined, param7: Function1<any> | undefined);
    public constructor(param0: io.dcloud.uts.UTSArray, param1: Boolean, param2: Number, param3: string, param4: io.dcloud.uts.UTSArray, param5: Function1<any>, param6: Function1<any>, param7: Function1<any>, param8: number, param9: DefaultConstructorMarker);
    public constructor();
    public getSourceType(): io.dcloud.uts.UTSArray | undefined;
    public getCompressed(): Boolean | undefined;
    public setMaxDuration(param0: Number | undefined): void;
    public getFail(): Function1<any> | undefined;
    public getSuccess(): Function1<any> | undefined;
    public getCamera(): string;
    public setSuccess(param0: Function1<any> | undefined): void;
    public setCamera(param0: string): void;
    public getExtension(): io.dcloud.uts.UTSArray | undefined;
    public setSourceType(param0: io.dcloud.uts.UTSArray | undefined): void;
    public getMaxDuration(): Number | undefined;
    public setComplete(param0: Function1<any> | undefined): void;
    public setExtension(param0: io.dcloud.uts.UTSArray | undefined): void;
    public setCompressed(param0: Boolean | undefined): void;
    public setFail(param0: Function1<any> | undefined): void;
    public getComplete(): Function1<any> | undefined;
}
