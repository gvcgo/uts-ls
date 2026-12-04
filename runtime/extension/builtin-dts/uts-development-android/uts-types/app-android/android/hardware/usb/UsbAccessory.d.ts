import Parcelable from '../../../android/os/Parcelable';
import Object from '../../../java/lang/Object';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class UsbAccessory implements Parcelable {
    public static class: Class<UsbAccessory>;
    public static CREATOR: Creator<any>;
    public constructor();
    public getVersion(): string;
    public toString(): string;
    public equals(param0: Object): boolean;
    public getDescription(): string;
    public getUri(): string;
    public getSerial(): string;
    public describeContents(): number;
    public getManufacturer(): string;
    public getModel(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public hashCode(): number;
}
