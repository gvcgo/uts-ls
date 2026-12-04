import DefaultConstructorMarker from '../../../../kotlin/jvm/internal/DefaultConstructorMarker';
import Function1 from '../../../../kotlin/jvm/functions/Function1';
import Class from '../../../../java/lang/Class';
import ChooseImageCropOptions from '../../../../uts/sdk/modules/DCloudUniMedia/ChooseImageCropOptions';
import Number from '../../../../java/lang/Number';
export default class ChooseImageOptions extends io.dcloud.uts.UTSObject {
    public static class: Class<ChooseImageOptions>;
    public constructor(param0: Number | undefined, param1: io.dcloud.uts.UTSArray | undefined, param2: io.dcloud.uts.UTSArray | undefined, param3: io.dcloud.uts.UTSArray | undefined, param4: ChooseImageCropOptions | undefined, param5: Function1<any> | undefined, param6: Function1<any> | undefined, param7: Function1<any> | undefined);
    public constructor(param0: Number, param1: io.dcloud.uts.UTSArray, param2: io.dcloud.uts.UTSArray, param3: io.dcloud.uts.UTSArray, param4: ChooseImageCropOptions, param5: Function1<any>, param6: Function1<any>, param7: Function1<any>, param8: number, param9: DefaultConstructorMarker);
    public constructor();
    public getSourceType(): io.dcloud.uts.UTSArray | undefined;
    public getFail(): Function1<any> | undefined;
    public setSizeType(param0: io.dcloud.uts.UTSArray | undefined): void;
    public getSuccess(): Function1<any> | undefined;
    public setSuccess(param0: Function1<any> | undefined): void;
    public getCount(): Number | undefined;
    public getExtension(): io.dcloud.uts.UTSArray | undefined;
    public setSourceType(param0: io.dcloud.uts.UTSArray | undefined): void;
    public setCount(param0: Number | undefined): void;
    public setCrop(param0: ChooseImageCropOptions | undefined): void;
    public setComplete(param0: Function1<any> | undefined): void;
    public setExtension(param0: io.dcloud.uts.UTSArray | undefined): void;
    public getSizeType(): io.dcloud.uts.UTSArray | undefined;
    public getCrop(): ChooseImageCropOptions | undefined;
    public setFail(param0: Function1<any> | undefined): void;
    public getComplete(): Function1<any> | undefined;
}
