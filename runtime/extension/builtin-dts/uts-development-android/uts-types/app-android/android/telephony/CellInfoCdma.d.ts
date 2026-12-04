import Parcelable from '../../android/os/Parcelable';
import CellSignalStrengthCdma from '../../android/telephony/CellSignalStrengthCdma';
import CellIdentity from '../../android/telephony/CellIdentity';
import CellIdentityCdma from '../../android/telephony/CellIdentityCdma';
import Creator from '../../android/os/Parcelable/Creator';
import CellInfo from '../../android/telephony/CellInfo';
import Parcel from '../../android/os/Parcel';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import CellSignalStrength from '../../android/telephony/CellSignalStrength';
export default class CellInfoCdma extends CellInfo implements Parcelable {
    public static class: Class<CellInfoCdma>;
    public static CREATOR: Creator<any>;
    public constructor();
    public toString(): string;
    public getCellSignalStrength(): CellSignalStrengthCdma;
    public getCellSignalStrength(): CellSignalStrength;
    public getCellIdentity(): CellIdentityCdma;
    public equals(param0: Object): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getCellIdentity(): CellIdentity;
    public describeContents(): number;
    public hashCode(): number;
}
