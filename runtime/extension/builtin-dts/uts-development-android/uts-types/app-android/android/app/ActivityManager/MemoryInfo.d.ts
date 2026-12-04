import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class MemoryInfo implements Parcelable {
    public static class: Class<MemoryInfo>;
    public threshold: number;
    public availMem: number;
    public lowMemory: boolean;
    public totalMem: number;
    public static CREATOR: Creator<any>;
    public constructor();
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
    public readFromParcel(param0: Parcel): void;
}
