import Parcelable from '../../android/os/Parcelable';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class GnssCapabilities implements Parcelable {
    public static class: Class<GnssCapabilities>;
    public static CREATOR: Creator<any>;
    public hasNavigationMessages(): boolean;
    public hasAntennaInfo(): boolean;
    public hasGnssAntennaInfo(): boolean;
    public toString(): string;
    public equals(param0: Object): boolean;
    public hasMeasurements(): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
    public hashCode(): number;
}
