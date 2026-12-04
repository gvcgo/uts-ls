import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class UsbEndpoint implements Parcelable {
    public static class: Class<UsbEndpoint>;
    public static CREATOR: Creator<any>;
    public constructor();
    public getAttributes(): number;
    public getEndpointNumber(): number;
    public toString(): string;
    public getAddress(): number;
    public getDirection(): number;
    public getMaxPacketSize(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getInterval(): number;
    public getType(): number;
    public describeContents(): number;
}
