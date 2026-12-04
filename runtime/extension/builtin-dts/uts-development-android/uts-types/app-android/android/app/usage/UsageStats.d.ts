import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class UsageStats implements Parcelable {
    public static class: Class<UsageStats>;
    public static CREATOR: Creator<any>;
    public constructor(param0: UsageStats);
    public getLastTimeVisible(): number;
    public getTotalTimeForegroundServiceUsed(): number;
    public getTotalTimeInForeground(): number;
    public getTotalTimeVisible(): number;
    public getLastTimeForegroundServiceUsed(): number;
    public add(param0: UsageStats): void;
    public getFirstTimeStamp(): number;
    public describeContents(): number;
    public getLastTimeUsed(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getLastTimeStamp(): number;
    public getPackageName(): string;
}
