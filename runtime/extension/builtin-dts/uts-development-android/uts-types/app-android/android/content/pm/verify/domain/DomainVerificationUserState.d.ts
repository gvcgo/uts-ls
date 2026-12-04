import Parcelable from '../../../../../android/os/Parcelable';
import UserHandle from '../../../../../android/os/UserHandle';
import Map from '../../../../../java/util/Map';
import Object from '../../../../../java/lang/Object';
import Creator from '../../../../../android/os/Parcelable/Creator';
import Class from '../../../../../java/lang/Class';
import Parcel from '../../../../../android/os/Parcel';
export default class DomainVerificationUserState implements Parcelable {
    public static class: Class<DomainVerificationUserState>;
    public static CREATOR: Creator<any>;
    public static DOMAIN_STATE_SELECTED: number;
    public static DOMAIN_STATE_NONE: number;
    public static DOMAIN_STATE_VERIFIED: number;
    public constructor();
    public toString(): string;
    public equals(param0: Object): boolean;
    public getUser(): UserHandle;
    public describeContents(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public isLinkHandlingAllowed(): boolean;
    public getHostToStateMap(): Map<any, any>;
    public getPackageName(): string;
    public hashCode(): number;
}
