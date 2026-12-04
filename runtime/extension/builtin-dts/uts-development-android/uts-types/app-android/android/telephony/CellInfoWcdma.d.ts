import Parcelable from '../../android/os/Parcelable';
import CellIdentity from '../../android/telephony/CellIdentity';
import Creator from '../../android/os/Parcelable/Creator';
import CellInfo from '../../android/telephony/CellInfo';
import Parcel from '../../android/os/Parcel';
import CellIdentityWcdma from '../../android/telephony/CellIdentityWcdma';
import CellSignalStrengthWcdma from '../../android/telephony/CellSignalStrengthWcdma';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import CellSignalStrength from '../../android/telephony/CellSignalStrength';
export default class CellInfoWcdma extends CellInfo implements Parcelable {
    public static class: Class<CellInfoWcdma>;
    public static CREATOR: Creator<any>;
    public constructor();
    public toString(): string;
    public getCellSignalStrength(): CellSignalStrength;
    public equals(param0: Object): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getCellIdentity(): CellIdentityWcdma;
    public getCellIdentity(): CellIdentity;
    public describeContents(): number;
    public getCellSignalStrength(): CellSignalStrengthWcdma;
    public hashCode(): number;
}
