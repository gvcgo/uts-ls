import DefaultConstructorMarker from '../../../../kotlin/jvm/internal/DefaultConstructorMarker';
import Boolean from '../../../../java/lang/Boolean';
import Function1 from '../../../../kotlin/jvm/functions/Function1';
import Class from '../../../../java/lang/Class';
import Number from '../../../../java/lang/Number';
export default class GetLocationOptions extends io.dcloud.uts.UTSObject {
    public static class: Class<GetLocationOptions>;
    public constructor(param0: string, param1: Boolean | undefined, param2: Boolean | undefined, param3: Number | undefined, param4: Boolean | undefined, param5: Function1<any> | undefined, param6: Function1<any> | undefined, param7: Function1<any> | undefined);
    public constructor(param0: string, param1: Boolean, param2: Boolean, param3: Number, param4: Boolean, param5: Function1<any>, param6: Function1<any>, param7: Function1<any>, param8: number, param9: DefaultConstructorMarker);
    public constructor();
    public getType(): string;
    public setAltitude(param0: Boolean | undefined): void;
    public getAltitude(): Boolean | undefined;
    public setGeocode(param0: Boolean | undefined): void;
    public getFail(): Function1<any> | undefined;
    public getSuccess(): Function1<any> | undefined;
    public setHighAccuracyExpireTime(param0: Number | undefined): void;
    public setSuccess(param0: Function1<any> | undefined): void;
    public getHighAccuracyExpireTime(): Number | undefined;
    public setHighAccuracy(param0: Boolean | undefined): void;
    public setComplete(param0: Function1<any> | undefined): void;
    public isHighAccuracy(): Boolean | undefined;
    public getGeocode(): Boolean | undefined;
    public setFail(param0: Function1<any> | undefined): void;
    public setType(param0: string): void;
    public getComplete(): Function1<any> | undefined;
}
