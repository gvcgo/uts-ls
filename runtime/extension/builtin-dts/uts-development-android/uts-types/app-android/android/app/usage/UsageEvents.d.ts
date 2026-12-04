import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Event from '../../../android/app/usage/UsageEvents/Event';
import Parcel from '../../../android/os/Parcel';
export default class UsageEvents implements Parcelable {
    public static class: Class<UsageEvents>;
    public static CREATOR: Creator<any>;
    static Event: typeof Event;
    public constructor();
    public writeToParcel(param0: Parcel, param1: number): void;
    public hasNextEvent(): boolean;
    public describeContents(): number;
    public getNextEvent(param0: Event): boolean;
}
