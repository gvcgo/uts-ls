import CellIdentity from '../../android/telephony/CellIdentity';
import Set from '../../java/util/Set';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import ClosedSubscriberGroupInfo from '../../android/telephony/ClosedSubscriberGroupInfo';
import Parcel from '../../android/os/Parcel';
export default class CellIdentityTdscdma extends CellIdentity {
    public static class: Class<CellIdentityTdscdma>;
    public static CREATOR: Creator<any>;
    public constructor();
    public getMobileNetworkOperator(): string;
    public toString(): string;
    public getMccString(): string;
    public equals(param0: Object): boolean;
    public getClosedSubscriberGroupInfo(): ClosedSubscriberGroupInfo;
    public getUarfcn(): number;
    public getAdditionalPlmns(): Set<any>;
    public describeContents(): number;
    public getLac(): number;
    public getCpid(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getMncString(): string;
    public getCid(): number;
    public hashCode(): number;
}
