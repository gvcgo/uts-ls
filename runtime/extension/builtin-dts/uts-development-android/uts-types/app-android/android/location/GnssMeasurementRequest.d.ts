import Parcelable from '../../android/os/Parcelable';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class GnssMeasurementRequest implements Parcelable {
    public static class: Class<GnssMeasurementRequest>;
    public static CREATOR: Creator<any>;
    public toString(): string;
    public equals(param0: Object): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public isFullTracking(): boolean;
    public describeContents(): number;
    public hashCode(): number;
}
