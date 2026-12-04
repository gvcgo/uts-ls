import DefaultConstructorMarker from '../../../../kotlin/jvm/internal/DefaultConstructorMarker';
import Class from '../../../../java/lang/Class';
import Number from '../../../../java/lang/Number';
export default class GetVideoInfoSuccessCallback extends io.dcloud.uts.UTSObject {
    public static class: Class<GetVideoInfoSuccessCallback>;
    public constructor(param0: string, param1: string, param2: Number, param3: Number, param4: Number, param5: Number, param6: Number | undefined, param7: Number | undefined);
    public constructor(param0: string, param1: string, param2: Number, param3: Number, param4: Number, param5: Number, param6: Number, param7: Number, param8: number, param9: DefaultConstructorMarker);
    public getType(): string;
    public setBitrate(param0: Number | undefined): void;
    public setDuration(param0: Number): void;
    public getHeight(): Number;
    public setWidth(param0: Number): void;
    public setOrientation(param0: string): void;
    public setSize(param0: Number): void;
    public setFps(param0: Number | undefined): void;
    public getFps(): Number | undefined;
    public getBitrate(): Number | undefined;
    public getOrientation(): string;
    public setHeight(param0: Number): void;
    public getSize(): Number;
    public getWidth(): Number;
    public getDuration(): Number;
    public setType(param0: string): void;
}
