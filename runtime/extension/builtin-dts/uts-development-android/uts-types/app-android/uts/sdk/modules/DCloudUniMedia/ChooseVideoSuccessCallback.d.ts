import DefaultConstructorMarker from '../../../../kotlin/jvm/internal/DefaultConstructorMarker';
import Class from '../../../../java/lang/Class';
import Number from '../../../../java/lang/Number';
export default class ChooseVideoSuccessCallback extends io.dcloud.uts.UTSObject {
    public static class: Class<ChooseVideoSuccessCallback>;
    public constructor(param0: string, param1: Number, param2: Number, param3: Number, param4: Number, param5: string, param6: number, param7: DefaultConstructorMarker);
    public constructor(param0: string, param1: Number, param2: Number, param3: Number, param4: Number, param5: string);
    public setDuration(param0: Number): void;
    public getName(): string;
    public getTempFilePath(): string;
    public setHeight(param0: Number): void;
    public getHeight(): Number;
    public setTempFilePath(param0: string): void;
    public setWidth(param0: Number): void;
    public setName(param0: string): void;
    public getSize(): Number;
    public getWidth(): Number;
    public getDuration(): Number;
    public setSize(param0: Number): void;
}
