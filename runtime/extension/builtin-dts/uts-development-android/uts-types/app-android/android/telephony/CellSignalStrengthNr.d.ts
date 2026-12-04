import List from '../../java/util/List';
import Parcelable from '../../android/os/Parcelable';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
import CellSignalStrength from '../../android/telephony/CellSignalStrength';
export default class CellSignalStrengthNr extends CellSignalStrength implements Parcelable {
    public static class: Class<CellSignalStrengthNr>;
    public static CREATOR: Creator<any>;
    public constructor();
    public getCsiCqiTableIndex(): number;
    public getSsRsrp(): number;
    public toString(): string;
    public equals(param0: Object): boolean;
    public getAsuLevel(): number;
    public getCsiCqiReport(): List<any>;
    public getCsiRsrq(): number;
    public getLevel(): number;
    public getSsRsrq(): number;
    public describeContents(): number;
    public getCsiSinr(): number;
    public getCsiRsrp(): number;
    public getSsSinr(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getDbm(): number;
    public hashCode(): number;
}
