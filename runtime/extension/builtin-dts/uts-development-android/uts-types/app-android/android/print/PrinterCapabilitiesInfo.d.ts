import Parcelable from '../../android/os/Parcelable';
import Builder from '../../android/print/PrinterCapabilitiesInfo/Builder';
import Creator from '../../android/os/Parcelable/Creator';
import PrintAttributes from '../../android/print/PrintAttributes';
import Parcel from '../../android/os/Parcel';
import List from '../../java/util/List';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Margins from '../../android/print/PrintAttributes/Margins';
export default class PrinterCapabilitiesInfo implements Parcelable {
    public static class: Class<PrinterCapabilitiesInfo>;
    public static CREATOR: Creator<any>;
    static Builder: typeof Builder;
    public constructor();
    public toString(): string;
    public equals(param0: Object): boolean;
    public getMediaSizes(): List<any>;
    public getMinMargins(): Margins;
    public getResolutions(): List<any>;
    public describeContents(): number;
    public getDefaults(): PrintAttributes;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getColorModes(): number;
    public getDuplexModes(): number;
    public hashCode(): number;
}
