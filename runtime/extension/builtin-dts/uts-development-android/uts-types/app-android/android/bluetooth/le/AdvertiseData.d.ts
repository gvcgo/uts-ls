import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Parcel from '../../../android/os/Parcel';
import SparseArray from '../../../android/util/SparseArray';
import List from '../../../java/util/List';
import Map from '../../../java/util/Map';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Builder from '../../../android/bluetooth/le/AdvertiseData/Builder';
export default class AdvertiseData implements Parcelable {
    public static class: Class<AdvertiseData>;
    public static CREATOR: Creator<any>;
    static Builder: typeof Builder;
    public getServiceSolicitationUuids(): List<any>;
    public toString(): string;
    public getIncludeDeviceName(): boolean;
    public equals(param0: Object): boolean;
    public getManufacturerSpecificData(): SparseArray<any>;
    public describeContents(): number;
    public getServiceUuids(): List<any>;
    public getServiceData(): Map<any, any>;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getIncludeTxPowerLevel(): boolean;
    public hashCode(): number;
}
