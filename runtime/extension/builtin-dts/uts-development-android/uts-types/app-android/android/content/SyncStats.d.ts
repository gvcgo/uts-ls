import Parcelable from '../../android/os/Parcelable';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class SyncStats implements Parcelable {
    public static class: Class<SyncStats>;
    public numAuthExceptions: number;
    public numEntries: number;
    public numUpdates: number;
    public numConflictDetectedExceptions: number;
    public numSkippedEntries: number;
    public numDeletes: number;
    public numInserts: number;
    public numParseExceptions: number;
    public numIoExceptions: number;
    public static CREATOR: Creator<any>;
    public constructor(param0: Parcel);
    public constructor();
    public toString(): string;
    public describeContents(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public clear(): void;
}
