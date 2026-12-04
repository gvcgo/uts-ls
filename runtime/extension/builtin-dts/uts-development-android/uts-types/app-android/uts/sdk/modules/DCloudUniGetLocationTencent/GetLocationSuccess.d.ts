import DefaultConstructorMarker from '../../../../kotlin/jvm/internal/DefaultConstructorMarker';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import Number from '../../../../java/lang/Number';
export default class GetLocationSuccess extends io.dcloud.uts.UTSObject {
    public static class: Class<GetLocationSuccess>;
    public constructor(param0: Number, param1: Number, param2: Number, param3: Number, param4: Number, param5: Number, param6: Number, param7: Object | undefined);
    public constructor(param0: Number, param1: Number, param2: Number, param3: Number, param4: Number, param5: Number, param6: Number, param7: Object, param8: number, param9: DefaultConstructorMarker);
    public getLongitude(): Number;
    public getAltitude(): Number;
    public getAddress(): Object | undefined;
    public setSpeed(param0: Number): void;
    public getAccuracy(): Number;
    public setAccuracy(param0: Number): void;
    public setVerticalAccuracy(param0: Number): void;
    public setHorizontalAccuracy(param0: Number): void;
    public getVerticalAccuracy(): Number;
    public setLongitude(param0: Number): void;
    public setLatitude(param0: Number): void;
    public getSpeed(): Number;
    public setAddress(param0: Object | undefined): void;
    public getLatitude(): Number;
    public getHorizontalAccuracy(): Number;
    public setAltitude(param0: Number): void;
}
