import CellIdentity from '../../android/telephony/CellIdentity';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import CellInfo from '../../android/telephony/CellInfo';
import Parcel from '../../android/os/Parcel';
import CellSignalStrength from '../../android/telephony/CellSignalStrength';
export default class CellInfoNr extends CellInfo {
    public static class: Class<CellInfoNr>;
    public static CREATOR: Creator<any>;
    public constructor();
    public toString(): string;
    public getCellSignalStrength(): CellSignalStrength;
    public equals(param0: Object): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getCellIdentity(): CellIdentity;
    public hashCode(): number;
}
