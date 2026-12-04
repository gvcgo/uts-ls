import Parcelable from '../../../../../../android/os/Parcelable';
import Object from '../../../../../../java/lang/Object';
import Creator from '../../../../../../android/os/Parcelable/Creator';
import Class from '../../../../../../java/lang/Class';
import Parcel from '../../../../../../android/os/Parcel';
export default class UserCredential implements Parcelable {
    public static class: Class<UserCredential>;
    public static CREATOR: Creator<any>;
    public constructor(param0: UserCredential);
    public constructor();
    public toString(): string;
    public equals(param0: Object): boolean;
    public describeContents(): number;
    public setEapType(param0: number): void;
    public setNonEapInnerMethod(param0: string): void;
    public getNonEapInnerMethod(): string;
    public getUsername(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public setPassword(param0: string): void;
    public setUsername(param0: string): void;
    public getPassword(): string;
    public getEapType(): number;
    public hashCode(): number;
}
