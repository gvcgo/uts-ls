import Parcelable from '../../android/os/Parcelable';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class SyncAdapterType implements Parcelable {
    public static class: Class<SyncAdapterType>;
    public authority: string;
    public accountType: string;
    public isKey: boolean;
    public static CREATOR: Creator<any>;
    public constructor(param0: string, param1: string, param2: boolean, param3: boolean);
    public constructor(param0: Parcel);
    public supportsUploading(): boolean;
    public isAlwaysSyncable(): boolean;
    public toString(): string;
    public allowParallelSyncs(): boolean;
    public equals(param0: Object): boolean;
    public describeContents(): number;
    public isUserVisible(): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getSettingsActivity(): string;
    public hashCode(): number;
    public static newKey(param0: string, param1: string): SyncAdapterType;
}
