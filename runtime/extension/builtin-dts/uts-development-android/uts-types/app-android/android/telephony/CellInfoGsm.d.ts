import Parcelable from '../../android/os/Parcelable';
import CellSignalStrengthGsm from '../../android/telephony/CellSignalStrengthGsm';
import CellIdentity from '../../android/telephony/CellIdentity';
import Creator from '../../android/os/Parcelable/Creator';
import CellInfo from '../../android/telephony/CellInfo';
import Parcel from '../../android/os/Parcel';
import CellIdentityGsm from '../../android/telephony/CellIdentityGsm';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import CellSignalStrength from '../../android/telephony/CellSignalStrength';
export default class CellInfoGsm extends CellInfo implements Parcelable {
    public static class: Class<CellInfoGsm>;
    public static CREATOR: Creator<any>;
    public constructor();
    public toString(): string;
    public getCellSignalStrength(): CellSignalStrength;
    public equals(param0: Object): boolean;
    public getCellIdentity(): CellIdentityGsm;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getCellSignalStrength(): CellSignalStrengthGsm;
    public getCellIdentity(): CellIdentity;
    public describeContents(): number;
    public hashCode(): number;
}
