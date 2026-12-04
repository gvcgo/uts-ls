import Parcelable from '../../android/os/Parcelable';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class DhcpInfo implements Parcelable {
    public static class: Class<DhcpInfo>;
    public serverAddress: number;
    public gateway: number;
    public dns2: number;
    public dns1: number;
    public ipAddress: number;
    public netmask: number;
    public leaseDuration: number;
    public static CREATOR: Creator<any>;
    public constructor();
    public toString(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
}
