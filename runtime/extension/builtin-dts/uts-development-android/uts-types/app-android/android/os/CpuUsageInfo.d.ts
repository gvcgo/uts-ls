import Parcelable from '../../android/os/Parcelable';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class CpuUsageInfo implements Parcelable {
    public static class: Class<CpuUsageInfo>;
    public static CREATOR: Creator<any>;
    public constructor();
    public writeToParcel(param0: Parcel, param1: number): void;
    public getTotal(): number;
    public getActive(): number;
    public describeContents(): number;
}
