import ParcelUuid from '../../../../android/os/ParcelUuid';
import Class from '../../../../java/lang/Class';
import AdvertiseData from '../../../../android/bluetooth/le/AdvertiseData';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setIncludeDeviceName(param0: boolean): Builder;
    public addServiceData(param0: ParcelUuid, param1: number[]): Builder;
    public addManufacturerData(param0: number, param1: number[]): Builder;
    public setIncludeTxPowerLevel(param0: boolean): Builder;
    public build(): AdvertiseData;
    public addServiceUuid(param0: ParcelUuid): Builder;
    public addServiceSolicitationUuid(param0: ParcelUuid): Builder;
}
