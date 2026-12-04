import Parcelable from '../../android/os/Parcelable';
import Builder from '../../android/content/SyncRequest/Builder';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class SyncRequest implements Parcelable {
    public static class: Class<SyncRequest>;
    public static CREATOR: Creator<any>;
    static Builder: typeof Builder;
    public constructor();
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
}
