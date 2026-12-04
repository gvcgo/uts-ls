import DefaultConstructorMarker from '../../../../kotlin/jvm/internal/DefaultConstructorMarker';
import Class from '../../../../java/lang/Class';
import Number from '../../../../java/lang/Number';
export default class GetImageInfoSuccessCallback extends io.dcloud.uts.UTSObject {
    public static class: Class<GetImageInfoSuccessCallback>;
    public constructor(param0: Number, param1: Number, param2: string, param3: string, param4: string, param5: number, param6: DefaultConstructorMarker);
    public constructor(param0: Number, param1: Number, param2: string, param3: string, param4: string);
    public getPath(): string;
    public getType(): string;
    public getOrientation(): string;
    public setPath(param0: string): void;
    public setHeight(param0: Number): void;
    public getHeight(): Number;
    public setWidth(param0: Number): void;
    public setOrientation(param0: string): void;
    public getWidth(): Number;
    public setType(param0: string): void;
}
