import Parcelable from '../../../../../android/os/Parcelable';
import Collection from '../../../../../java/util/Collection';
import Creator from '../../../../../android/os/Parcelable/Creator';
import Parcel from '../../../../../android/os/Parcel';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
export default class HomeSp implements Parcelable {
    public static class: Class<HomeSp>;
    public static CREATOR: Creator<any>;
    public constructor(param0: HomeSp);
    public constructor();
    public setFriendlyName(param0: string): void;
    public toString(): string;
    public getOtherHomePartnersList(): Collection<any>;
    public equals(param0: Object): boolean;
    public setOtherHomePartnersList(param0: Collection<any>): void;
    public describeContents(): number;
    public getFqdn(): string;
    public setMatchAnyOis(param0: number[]): void;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getFriendlyName(): string;
    public getMatchAllOis(): number[];
    public getRoamingConsortiumOis(): number[];
    public getMatchAnyOis(): number[];
    public setRoamingConsortiumOis(param0: number[]): void;
    public setMatchAllOis(param0: number[]): void;
    public setFqdn(param0: string): void;
    public hashCode(): number;
}
