import Parcelable from '../../android/os/Parcelable';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class UserHandle implements Parcelable {
    public static class: Class<UserHandle>;
    public static CREATOR: Creator<any>;
    public constructor(param0: Parcel);
    public toString(): string;
    public equals(param0: Object): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
    public hashCode(): number;
    public static readFromParcel(param0: Parcel): UserHandle;
    public static writeToParcel(param0: UserHandle, param1: Parcel): void;
    public static getUserHandleForUid(param0: number): UserHandle;
}
