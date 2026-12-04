import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class DisplayHash implements Parcelable {
    public static class: Class<DisplayHash>;
    public static CREATOR: Creator<any>;
    public constructor();
    public toString(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
}
