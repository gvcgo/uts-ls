import CellIdentity from '../../android/telephony/CellIdentity';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class CellIdentityCdma extends CellIdentity {
    public static class: Class<CellIdentityCdma>;
    public static CREATOR: Creator<any>;
    public constructor();
    public toString(): string;
    public getNetworkId(): number;
    public getLatitude(): number;
    public equals(param0: Object): boolean;
    public getSystemId(): number;
    public getBasestationId(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getLongitude(): number;
    public hashCode(): number;
}
