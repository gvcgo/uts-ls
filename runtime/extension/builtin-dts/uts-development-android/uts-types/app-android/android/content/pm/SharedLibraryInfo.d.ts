import List from '../../../java/util/List';
import Parcelable from '../../../android/os/Parcelable';
import VersionedPackage from '../../../android/content/pm/VersionedPackage';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class SharedLibraryInfo implements Parcelable {
    public static class: Class<SharedLibraryInfo>;
    public static TYPE_BUILTIN: number;
    public static CREATOR: Creator<any>;
    public static TYPE_STATIC: number;
    public static TYPE_DYNAMIC: number;
    public static VERSION_UNDEFINED: number;
    public constructor();
    public toString(): string;
    public getName(): string;
    public getDependentPackages(): List<any>;
    public getVersion(): number;
    public describeContents(): number;
    public getLongVersion(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getType(): number;
    public getDeclaringPackage(): VersionedPackage;
}
