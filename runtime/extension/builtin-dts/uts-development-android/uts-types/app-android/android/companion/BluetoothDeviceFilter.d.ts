import DeviceFilter from '../../android/companion/DeviceFilter';
import Builder from '../../android/companion/BluetoothDeviceFilter/Builder';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class BluetoothDeviceFilter implements DeviceFilter {
    public static class: Class<BluetoothDeviceFilter>;
    public static CREATOR: Creator<any>;
    static Builder: typeof Builder;
    public toString(): string;
    public equals(param0: Object): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
    public hashCode(): number;
}
