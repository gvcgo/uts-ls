import DeviceFilter from '../../android/companion/DeviceFilter';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Builder from '../../android/companion/WifiDeviceFilter/Builder';
import Parcel from '../../android/os/Parcel';
export default class WifiDeviceFilter implements DeviceFilter {
    public static class: Class<WifiDeviceFilter>;
    public static CREATOR: Creator<any>;
    static Builder: typeof Builder;
    public constructor();
    public equals(param0: Object): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
    public hashCode(): number;
}
