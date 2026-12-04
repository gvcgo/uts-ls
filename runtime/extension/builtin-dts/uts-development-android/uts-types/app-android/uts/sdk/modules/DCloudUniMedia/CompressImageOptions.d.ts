import DefaultConstructorMarker from '../../../../kotlin/jvm/internal/DefaultConstructorMarker';
import Function1 from '../../../../kotlin/jvm/functions/Function1';
import Class from '../../../../java/lang/Class';
import Number from '../../../../java/lang/Number';
export default class CompressImageOptions extends io.dcloud.uts.UTSObject {
    public static class: Class<CompressImageOptions>;
    public constructor(param0: string, param1: Number, param2: Number, param3: string, param4: string, param5: Number, param6: Number, param7: Function1<any>, param8: Function1<any>, param9: Function1<any>, param10: number, param11: DefaultConstructorMarker);
    public constructor(param0: string, param1: Number | undefined, param2: Number | undefined, param3: string, param4: string, param5: Number | undefined, param6: Number | undefined, param7: Function1<any> | undefined, param8: Function1<any> | undefined, param9: Function1<any> | undefined);
    public getQuality(): Number | undefined;
    public getCompressedWidth(): Number | undefined;
    public setCompressedHeight(param0: Number | undefined): void;
    public setQuality(param0: Number | undefined): void;
    public setRotate(param0: Number | undefined): void;
    public getFail(): Function1<any> | undefined;
    public getSuccess(): Function1<any> | undefined;
    public getHeight(): string;
    public setSuccess(param0: Function1<any> | undefined): void;
    public getCompressedHeight(): Number | undefined;
    public setCompressedWidth(param0: Number | undefined): void;
    public setSrc(param0: string): void;
    public setComplete(param0: Function1<any> | undefined): void;
    public getRotate(): Number | undefined;
    public getSrc(): string;
    public getWidth(): string;
    public setHeight(param0: string): void;
    public setWidth(param0: string): void;
    public setFail(param0: Function1<any> | undefined): void;
    public getComplete(): Function1<any> | undefined;
}
