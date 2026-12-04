import Parcelable from '../../../../android/os/Parcelable';
import Creator from '../../../../android/os/Parcelable/Creator';
import HomeSp from '../../../../android/net/wifi/hotspot2/pps/HomeSp';
import Parcel from '../../../../android/os/Parcel';
import Object from '../../../../java/lang/Object';
import Credential from '../../../../android/net/wifi/hotspot2/pps/Credential';
import Class from '../../../../java/lang/Class';
export default class PasspointConfiguration implements Parcelable {
    public static class: Class<PasspointConfiguration>;
    public static CREATOR: Creator<any>;
    public constructor(param0: PasspointConfiguration);
    public constructor();
    public toString(): string;
    public setDecoratedIdentityPrefix(param0: string): void;
    public getDecoratedIdentityPrefix(): string;
    public equals(param0: Object): boolean;
    public setHomeSp(param0: HomeSp): void;
    public setCredential(param0: Credential): void;
    public describeContents(): number;
    public isOsuProvisioned(): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getHomeSp(): HomeSp;
    public getCredential(): Credential;
    public getSubscriptionExpirationTimeMillis(): number;
    public getUniqueId(): string;
    public hashCode(): number;
}
