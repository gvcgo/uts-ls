import Parcelable from '../../../../../android/os/Parcelable';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import Parcel from '../../../../../android/os/Parcel';
export default class WifiP2pServiceRequest implements Parcelable {
    public static class: Class<WifiP2pServiceRequest>;
    public constructor();
    public equals(param0: Object): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
    public hashCode(): number;
    public static newInstance(param0: number, param1: string): WifiP2pServiceRequest;
    public static newInstance(param0: number): WifiP2pServiceRequest;
}
