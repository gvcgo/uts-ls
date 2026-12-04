import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import UsbInterface from '../../../android/hardware/usb/UsbInterface';
import Parcel from '../../../android/os/Parcel';
export default class UsbConfiguration implements Parcelable {
    public static class: Class<UsbConfiguration>;
    public static CREATOR: Creator<any>;
    public constructor();
    public getInterface(param0: number): UsbInterface;
    public toString(): string;
    public getId(): number;
    public getName(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public isRemoteWakeup(): boolean;
    public getMaxPower(): number;
    public getInterfaceCount(): number;
    public isSelfPowered(): boolean;
    public describeContents(): number;
}
