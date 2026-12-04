import CellIdentity from '../../android/telephony/CellIdentity';
import Set from '../../java/util/Set';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import ClosedSubscriberGroupInfo from '../../android/telephony/ClosedSubscriberGroupInfo';
import Parcel from '../../android/os/Parcel';
export default class CellIdentityLte extends CellIdentity {
    public static class: Class<CellIdentityLte>;
    public static CREATOR: Creator<any>;
    public constructor();
    public getMobileNetworkOperator(): string;
    public toString(): string;
    public getMccString(): string;
    public equals(param0: Object): boolean;
    public getClosedSubscriberGroupInfo(): ClosedSubscriberGroupInfo;
    public getPci(): number;
    public getAdditionalPlmns(): Set<any>;
    public getEarfcn(): number;
    public getBandwidth(): number;
    public getBands(): number[];
    public getCi(): number;
    public getTac(): number;
    public getMnc(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getMncString(): string;
    public getMcc(): number;
    public hashCode(): number;
}
