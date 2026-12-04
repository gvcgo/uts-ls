import Parcelable from '../../android/os/Parcelable';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
import CellSignalStrength from '../../android/telephony/CellSignalStrength';
export default class CellSignalStrengthTdscdma extends CellSignalStrength implements Parcelable {
    public static class: Class<CellSignalStrengthTdscdma>;
    public static CREATOR: Creator<any>;
    public constructor();
    public toString(): string;
    public equals(param0: Object): boolean;
    public getRscp(): number;
    public getAsuLevel(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getDbm(): number;
    public getLevel(): number;
    public describeContents(): number;
    public hashCode(): number;
}
