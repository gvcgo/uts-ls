import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class TimerStat implements Parcelable {
    public static class: Class<TimerStat>;
    public static CREATOR: Creator<any>;
    public constructor(param0: number, param1: number);
    public constructor();
    public constructor(param0: Parcel);
    public setCount(param0: number): void;
    public setTime(param0: number): void;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getCount(): number;
    public getTime(): number;
    public describeContents(): number;
}
