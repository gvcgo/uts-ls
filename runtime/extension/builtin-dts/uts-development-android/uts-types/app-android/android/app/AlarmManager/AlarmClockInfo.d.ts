import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import PendingIntent from '../../../android/app/PendingIntent';
import Parcel from '../../../android/os/Parcel';
export default class AlarmClockInfo implements Parcelable {
    public static class: Class<AlarmClockInfo>;
    public static CREATOR: Creator<any>;
    public constructor(param0: number, param1: PendingIntent);
    public getShowIntent(): PendingIntent;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getTriggerTime(): number;
    public describeContents(): number;
}
