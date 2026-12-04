import Parcelable from '../../android/os/Parcelable';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
import CellSignalStrength from '../../android/telephony/CellSignalStrength';
export default class CellSignalStrengthLte extends CellSignalStrength implements Parcelable {
    public static class: Class<CellSignalStrengthLte>;
    public static CREATOR: Creator<any>;
    public constructor();
    public toString(): string;
    public getCqiTableIndex(): number;
    public equals(param0: Object): boolean;
    public getRsrp(): number;
    public getAsuLevel(): number;
    public getCqi(): number;
    public getLevel(): number;
    public getRssi(): number;
    public describeContents(): number;
    public getRssnr(): number;
    public getRsrq(): number;
    public getTimingAdvance(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getDbm(): number;
    public hashCode(): number;
}
