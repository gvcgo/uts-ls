import SparseArray from '../../../android/util/SparseArray';
import List from '../../../java/util/List';
import Map from '../../../java/util/Map';
import ParcelUuid from '../../../android/os/ParcelUuid';
import Class from '../../../java/lang/Class';
export default class ScanRecord {
    public static class: Class<ScanRecord>;
    public getServiceUuids(): List<any>;
    public getServiceSolicitationUuids(): List<any>;
    public toString(): string;
    public getManufacturerSpecificData(param0: number): number[];
    public getManufacturerSpecificData(): SparseArray<any>;
    public getServiceData(): Map<any, any>;
    public getServiceData(param0: ParcelUuid): number[];
    public getTxPowerLevel(): number;
    public getDeviceName(): string;
    public getBytes(): number[];
    public getAdvertiseFlags(): number;
}
