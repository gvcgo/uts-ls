import Parcelable from '../../android/os/Parcelable';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class BluetoothHealthAppConfiguration implements Parcelable {
    public static class: Class<BluetoothHealthAppConfiguration>;
    public static CREATOR: Creator<any>;
    public constructor();
    public getRole(): number;
    public getName(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getDataType(): number;
    public describeContents(): number;
}
