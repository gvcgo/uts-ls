import Parcelable from '../../android/os/Parcelable';
import Creator from '../../android/os/Parcelable/Creator';
import Parcel from '../../android/os/Parcel';
import Inet6Address from '../../java/net/Inet6Address';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class MacAddress implements Parcelable {
    public static class: Class<MacAddress>;
    public static TYPE_UNICAST: number;
    public static CREATOR: Creator<any>;
    public static TYPE_MULTICAST: number;
    public static BROADCAST_ADDRESS: MacAddress;
    public static TYPE_BROADCAST: number;
    public isLocallyAssigned(): boolean;
    public toString(): string;
    public matches(param0: MacAddress, param1: MacAddress): boolean;
    public equals(param0: Object): boolean;
    public toByteArray(): number[];
    public describeContents(): number;
    public getLinkLocalIpv6FromEui48Mac(): Inet6Address;
    public getAddressType(): number;
    public toOuiString(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public hashCode(): number;
    public static fromString(param0: string): MacAddress;
    public static fromBytes(param0: number[]): MacAddress;
}
