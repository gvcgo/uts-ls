import Parcelable from '../../android/os/Parcelable';
import CellIdentity from '../../android/telephony/CellIdentity';
import Creator from '../../android/os/Parcelable/Creator';
import CellInfo from '../../android/telephony/CellInfo';
import Parcel from '../../android/os/Parcel';
import CellSignalStrengthLte from '../../android/telephony/CellSignalStrengthLte';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import CellIdentityLte from '../../android/telephony/CellIdentityLte';
import CellSignalStrength from '../../android/telephony/CellSignalStrength';
export default class CellInfoLte extends CellInfo implements Parcelable {
    public static class: Class<CellInfoLte>;
    public static CREATOR: Creator<any>;
    public constructor();
    public toString(): string;
    public getCellSignalStrength(): CellSignalStrength;
    public equals(param0: Object): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getCellSignalStrength(): CellSignalStrengthLte;
    public getCellIdentity(): CellIdentity;
    public getCellIdentity(): CellIdentityLte;
    public describeContents(): number;
    public hashCode(): number;
}
