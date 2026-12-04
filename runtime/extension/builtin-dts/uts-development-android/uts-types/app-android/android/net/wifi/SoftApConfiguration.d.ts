import Parcelable from '../../../android/os/Parcelable';
import MacAddress from '../../../android/net/MacAddress';
import Object from '../../../java/lang/Object';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class SoftApConfiguration implements Parcelable {
    public static class: Class<SoftApConfiguration>;
    public static SECURITY_TYPE_WPA2_PSK: number;
    public static CREATOR: Creator<any>;
    public static SECURITY_TYPE_WPA3_SAE_TRANSITION: number;
    public static SECURITY_TYPE_WPA3_SAE: number;
    public static SECURITY_TYPE_OPEN: number;
    public toString(): string;
    public equals(param0: Object): boolean;
    public isHiddenSsid(): boolean;
    public describeContents(): number;
    public getSsid(): string;
    public getPassphrase(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getSecurityType(): number;
    public hashCode(): number;
    public getBssid(): MacAddress;
}
