import Parcelable from '../../../../android/os/Parcelable';
import Creator from '../../../../android/os/Parcelable/Creator';
import Class from '../../../../java/lang/Class';
import PeerHandle from '../../../../android/net/wifi/aware/PeerHandle';
import Parcel from '../../../../android/os/Parcel';
export default class ParcelablePeerHandle extends PeerHandle implements Parcelable {
    public static class: Class<ParcelablePeerHandle>;
    public static CREATOR: Creator<any>;
    public constructor(param0: PeerHandle);
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
}
