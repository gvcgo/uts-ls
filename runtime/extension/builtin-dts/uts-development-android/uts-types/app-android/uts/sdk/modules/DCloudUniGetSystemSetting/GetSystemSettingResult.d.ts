import DefaultConstructorMarker from '../../../../kotlin/jvm/internal/DefaultConstructorMarker';
import Boolean from '../../../../java/lang/Boolean';
import Class from '../../../../java/lang/Class';
export default class GetSystemSettingResult extends io.dcloud.uts.UTSObject {
    public static class: Class<GetSystemSettingResult>;
    public constructor(param0: Boolean, param1: string, param2: Boolean, param3: Boolean, param4: string, param5: string, param6: number, param7: DefaultConstructorMarker);
    public constructor();
    public constructor(param0: Boolean | undefined, param1: string, param2: Boolean | undefined, param3: Boolean | undefined, param4: string, param5: string);
    public getBluetoothError(): string;
    public setLocationEnabled(param0: Boolean | undefined): void;
    public setBluetoothEnabled(param0: Boolean | undefined): void;
    public setWifiEnabled(param0: Boolean | undefined): void;
    public getWifiError(): string;
    public getDeviceOrientation(): string;
    public getLocationEnabled(): Boolean | undefined;
    public getWifiEnabled(): Boolean | undefined;
    public setDeviceOrientation(param0: string): void;
    public getBluetoothEnabled(): Boolean | undefined;
    public setBluetoothError(param0: string): void;
    public setWifiError(param0: string): void;
}
