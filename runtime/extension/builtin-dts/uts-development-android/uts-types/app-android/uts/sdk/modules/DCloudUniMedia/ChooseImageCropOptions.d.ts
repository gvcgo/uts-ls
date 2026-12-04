import DefaultConstructorMarker from '../../../../kotlin/jvm/internal/DefaultConstructorMarker';
import Boolean from '../../../../java/lang/Boolean';
import Class from '../../../../java/lang/Class';
import Number from '../../../../java/lang/Number';
export default class ChooseImageCropOptions extends io.dcloud.uts.UTSObject {
    public static class: Class<ChooseImageCropOptions>;
    public constructor(param0: Number, param1: Number, param2: Number | undefined, param3: Boolean | undefined, param4: Boolean | undefined);
    public constructor(param0: Number, param1: Number, param2: Number, param3: Boolean, param4: Boolean, param5: number, param6: DefaultConstructorMarker);
    public getQuality(): Number | undefined;
    public setHeight(param0: Number): void;
    public getHeight(): Number;
    public getSaveToAlbum(): Boolean | undefined;
    public setWidth(param0: Number): void;
    public setQuality(param0: Number | undefined): void;
    public setResize(param0: Boolean | undefined): void;
    public setSaveToAlbum(param0: Boolean | undefined): void;
    public getWidth(): Number;
    public getResize(): Boolean | undefined;
}
