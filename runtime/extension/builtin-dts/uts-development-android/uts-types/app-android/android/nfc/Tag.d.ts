import Parcelable from '../../android/os/Parcelable';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class Tag implements Parcelable {
    public static class: Class<Tag>;
    public static CREATOR: Creator<any>;
    public constructor();
    public toString(): string;
    public getTechList(): string[];
    public writeToParcel(param0: Parcel, param1: number): void;
    public getId(): number[];
    public describeContents(): number;
}
