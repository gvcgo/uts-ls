import Parcelable from '../../../../../android/os/Parcelable';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import Parcel from '../../../../../android/os/Parcel';
export default class WifiP2pServiceInfo implements Parcelable {
    public static class: Class<WifiP2pServiceInfo>;
    public static SERVICE_TYPE_ALL: number;
    public static SERVICE_TYPE_BONJOUR: number;
    public static SERVICE_TYPE_UPNP: number;
    public static SERVICE_TYPE_VENDOR_SPECIFIC: number;
    public constructor();
    public equals(param0: Object): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
    public hashCode(): number;
}
