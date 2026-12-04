import Parcelable from '../../../android/os/Parcelable';
import UsbEndpoint from '../../../android/hardware/usb/UsbEndpoint';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class UsbInterface implements Parcelable {
    public static class: Class<UsbInterface>;
    public static CREATOR: Creator<any>;
    public constructor();
    public getAlternateSetting(): number;
    public toString(): string;
    public getName(): string;
    public getInterfaceClass(): number;
    public describeContents(): number;
    public getInterfaceSubclass(): number;
    public getEndpointCount(): number;
    public getEndpoint(param0: number): UsbEndpoint;
    public getInterfaceProtocol(): number;
    public getId(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
}
