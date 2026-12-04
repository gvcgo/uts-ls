import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class NetworkEvent implements Parcelable {
    public static class: Class<NetworkEvent>;
    public static CREATOR: Creator<any>;
    public constructor();
    public getId(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getTimestamp(): number;
    public describeContents(): number;
    public getPackageName(): string;
}
