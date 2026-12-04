import Parcelable from '../../android/os/Parcelable';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class BluetoothHidDeviceAppSdpSettings implements Parcelable {
    public static class: Class<BluetoothHidDeviceAppSdpSettings>;
    public static CREATOR: Creator<any>;
    public constructor(param0: string, param1: string, param2: string, param3: number, param4: number[]);
    public getDescription(): string;
    public getName(): string;
    public getDescriptors(): number[];
    public writeToParcel(param0: Parcel, param1: number): void;
    public getProvider(): string;
    public getSubclass(): number;
    public describeContents(): number;
}
