import CellIdentity from '../../android/telephony/CellIdentity';
import Set from '../../java/util/Set';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class CellIdentityNr extends CellIdentity {
    public static class: Class<CellIdentityNr>;
    public static CREATOR: Creator<any>;
    public constructor();
    public toString(): string;
    public equals(param0: Object): boolean;
    public getMccString(): string;
    public getPci(): number;
    public getAdditionalPlmns(): Set<any>;
    public getBands(): number[];
    public getNrarfcn(): number;
    public getTac(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getMncString(): string;
    public getNci(): number;
    public hashCode(): number;
}
