import List from '../../../java/util/List';
import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class ChangedPackages implements Parcelable {
    public static class: Class<ChangedPackages>;
    public static CREATOR: Creator<any>;
    public constructor(param0: number, param1: List<any>);
    public getSequenceNumber(): number;
    public getPackageNames(): List<any>;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
}
