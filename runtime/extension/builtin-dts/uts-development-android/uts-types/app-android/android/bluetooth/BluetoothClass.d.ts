import Device from '../../android/bluetooth/BluetoothClass/Device';
import Parcelable from '../../android/os/Parcelable';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
import Service from '../../android/bluetooth/BluetoothClass/Service';
export default class BluetoothClass implements Parcelable {
    public static class: Class<BluetoothClass>;
    public static CREATOR: Creator<any>;
    static Device: typeof Device;
    static Service: typeof Service;
    public constructor();
    public toString(): string;
    public hasService(param0: number): boolean;
    public equals(param0: Object): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getDeviceClass(): number;
    public getMajorDeviceClass(): number;
    public describeContents(): number;
    public hashCode(): number;
}
