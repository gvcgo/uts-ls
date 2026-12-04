import Parcelable from '../../../android/os/Parcelable';
import Object from '../../../java/lang/Object';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class PackageStats implements Parcelable {
    public static class: Class<PackageStats>;
    public externalCacheSize: number;
    public externalMediaSize: number;
    public codeSize: number;
    public dataSize: number;
    public cacheSize: number;
    public externalCodeSize: number;
    public externalDataSize: number;
    public packageName: string;
    public externalObbSize: number;
    public static CREATOR: Creator<any>;
    public constructor(param0: Parcel);
    public constructor(param0: PackageStats);
    public constructor(param0: string);
    public toString(): string;
    public equals(param0: Object): boolean;
    public describeContents(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public hashCode(): number;
}
