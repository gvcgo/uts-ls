import ParcelUuid from '../../../../android/os/ParcelUuid';
import ScanFilter from '../../../../android/bluetooth/le/ScanFilter';
import Class from '../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setServiceData(param0: ParcelUuid, param1: number[], param2: number[]): Builder;
    public setServiceSolicitationUuid(param0: ParcelUuid): Builder;
    public setManufacturerData(param0: number, param1: number[], param2: number[]): Builder;
    public setServiceUuid(param0: ParcelUuid, param1: ParcelUuid): Builder;
    public setServiceSolicitationUuid(param0: ParcelUuid, param1: ParcelUuid): Builder;
    public setServiceData(param0: ParcelUuid, param1: number[]): Builder;
    public setDeviceName(param0: string): Builder;
    public build(): ScanFilter;
    public setDeviceAddress(param0: string): Builder;
    public setServiceUuid(param0: ParcelUuid): Builder;
    public setManufacturerData(param0: number, param1: number[]): Builder;
}
