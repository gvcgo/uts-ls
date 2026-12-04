import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class EventStats implements Parcelable {
    public static class: Class<EventStats>;
    public static CREATOR: Creator<any>;
    public constructor(param0: EventStats);
    public getLastEventTime(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getCount(): number;
    public add(param0: EventStats): void;
    public getTotalTime(): number;
    public getLastTimeStamp(): number;
    public getFirstTimeStamp(): number;
    public describeContents(): number;
    public getEventType(): number;
}
