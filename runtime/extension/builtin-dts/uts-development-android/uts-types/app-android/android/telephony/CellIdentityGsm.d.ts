import CellIdentity from '../../android/telephony/CellIdentity';
import Set from '../../java/util/Set';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class CellIdentityGsm extends CellIdentity {
    public static class: Class<CellIdentityGsm>;
    public static CREATOR: Creator<any>;
    public constructor();
    public getMobileNetworkOperator(): string;
    public toString(): string;
    public getMccString(): string;
    public equals(param0: Object): boolean;
    public getPsc(): number;
    public getAdditionalPlmns(): Set<any>;
    public getLac(): number;
    public getBsic(): number;
    public getArfcn(): number;
    public getMnc(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getMncString(): string;
    public getCid(): number;
    public getMcc(): number;
    public hashCode(): number;
}
