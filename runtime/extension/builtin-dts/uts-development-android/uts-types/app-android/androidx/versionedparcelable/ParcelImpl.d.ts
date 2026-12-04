import VersionedParcelable from '../../androidx/versionedparcelable/VersionedParcelable';
import Parcelable from '../../android/os/Parcelable';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class ParcelImpl implements Parcelable {
    public static class: Class<ParcelImpl>;
    public static CREATOR: Creator<any>;
    public constructor(param0: VersionedParcelable);
    protected constructor(param0: Parcel);
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
    public getVersionedParcel<T>(): VersionedParcelable;
}
