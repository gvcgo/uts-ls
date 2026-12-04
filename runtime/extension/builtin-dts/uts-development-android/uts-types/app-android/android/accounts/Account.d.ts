import Parcelable from '../../android/os/Parcelable';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class Account implements Parcelable {
    public static class: Class<Account>;
    public name: string;
    public type: string;
    public static CREATOR: Creator<any>;
    public constructor(param0: Parcel);
    public constructor(param0: string, param1: string);
    public toString(): string;
    public equals(param0: Object): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
    public hashCode(): number;
}
