import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Builder from '../../../android/bluetooth/le/PeriodicAdvertisingParameters/Builder';
import Parcel from '../../../android/os/Parcel';
export default class PeriodicAdvertisingParameters implements Parcelable {
    public static class: Class<PeriodicAdvertisingParameters>;
    public static CREATOR: Creator<any>;
    static Builder: typeof Builder;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getIncludeTxPower(): boolean;
    public getInterval(): number;
    public describeContents(): number;
}
