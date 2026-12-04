import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class StorageStats implements Parcelable {
    public static class: Class<StorageStats>;
    public static CREATOR: Creator<any>;
    public constructor();
    public getAppBytes(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getCacheBytes(): number;
    public getDataBytes(): number;
    public getExternalCacheBytes(): number;
    public describeContents(): number;
}
