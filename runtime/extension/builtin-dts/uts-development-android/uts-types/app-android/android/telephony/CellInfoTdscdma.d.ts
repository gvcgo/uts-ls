import Parcelable from '../../android/os/Parcelable';
import CellIdentity from '../../android/telephony/CellIdentity';
import CellIdentityTdscdma from '../../android/telephony/CellIdentityTdscdma';
import Creator from '../../android/os/Parcelable/Creator';
import CellInfo from '../../android/telephony/CellInfo';
import Parcel from '../../android/os/Parcel';
import CellSignalStrengthTdscdma from '../../android/telephony/CellSignalStrengthTdscdma';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import CellSignalStrength from '../../android/telephony/CellSignalStrength';
export default class CellInfoTdscdma extends CellInfo implements Parcelable {
    public static class: Class<CellInfoTdscdma>;
    public static CREATOR: Creator<any>;
    public constructor();
    public toString(): string;
    public getCellSignalStrength(): CellSignalStrength;
    public equals(param0: Object): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getCellIdentity(): CellIdentity;
    public getCellSignalStrength(): CellSignalStrengthTdscdma;
    public describeContents(): number;
    public getCellIdentity(): CellIdentityTdscdma;
    public hashCode(): number;
}
