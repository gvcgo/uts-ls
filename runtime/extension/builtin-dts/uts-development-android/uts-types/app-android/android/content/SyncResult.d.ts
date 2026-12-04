import SyncStats from '../../android/content/SyncStats';
import Parcelable from '../../android/os/Parcelable';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class SyncResult implements Parcelable {
    public static class: Class<SyncResult>;
    public partialSyncUnavailable: boolean;
    public stats: SyncStats;
    public databaseError: boolean;
    public delayUntil: number;
    public fullSyncRequested: boolean;
    public tooManyRetries: boolean;
    public tooManyDeletions: boolean;
    public syncAlreadyInProgress: boolean;
    public moreRecordsToGet: boolean;
    public static CREATOR: Creator<any>;
    public static ALREADY_IN_PROGRESS: SyncResult;
    public constructor();
    public toString(): string;
    public hasSoftError(): boolean;
    public madeSomeProgress(): boolean;
    public toDebugString(): string;
    public hasError(): boolean;
    public describeContents(): number;
    public hasHardError(): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public clear(): void;
}
