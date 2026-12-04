import Parcelable from '../../../android/os/Parcelable';
import Object from '../../../java/lang/Object';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class VersionedPackage implements Parcelable {
    public static class: Class<VersionedPackage>;
    public static CREATOR: Creator<any>;
    public constructor(param0: string, param1: number);
    public constructor(param0: string, param1: number);
    public toString(): string;
    public equals(param0: Object): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getVersionCode(): number;
    public getLongVersionCode(): number;
    public describeContents(): number;
    public getPackageName(): string;
    public hashCode(): number;
}
