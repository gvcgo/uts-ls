import Parcelable from '../../android/os/Parcelable';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
import CellSignalStrength from '../../android/telephony/CellSignalStrength';
export default class CellSignalStrengthCdma extends CellSignalStrength implements Parcelable {
    public static class: Class<CellSignalStrengthCdma>;
    public static CREATOR: Creator<any>;
    public constructor();
    public toString(): string;
    public equals(param0: Object): boolean;
    public getAsuLevel(): number;
    public getEvdoLevel(): number;
    public getLevel(): number;
    public getCdmaEcio(): number;
    public describeContents(): number;
    public getEvdoEcio(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getDbm(): number;
    public getEvdoDbm(): number;
    public getCdmaDbm(): number;
    public getEvdoSnr(): number;
    public getCdmaLevel(): number;
    public hashCode(): number;
}
