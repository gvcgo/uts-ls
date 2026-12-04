import PrinterCapabilitiesInfo from '../../android/print/PrinterCapabilitiesInfo';
import Parcelable from '../../android/os/Parcelable';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import PrinterId from '../../android/print/PrinterId';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class PrinterInfo implements Parcelable {
    public static class: Class<PrinterInfo>;
    public static CREATOR: Creator<any>;
    public static STATUS_BUSY: number;
    public static STATUS_IDLE: number;
    public static STATUS_UNAVAILABLE: number;
    public toString(): string;
    public equals(param0: Object): boolean;
    public getDescription(): string;
    public getName(): string;
    public getId(): PrinterId;
    public describeContents(): number;
    public getCapabilities(): PrinterCapabilitiesInfo;
    public getStatus(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public hashCode(): number;
}
