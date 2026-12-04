import Inet6Address from '../../../../java/net/Inet6Address';
import Parcelable from '../../../../android/os/Parcelable';
import TransportInfo from '../../../../android/net/TransportInfo';
import Object from '../../../../java/lang/Object';
import Creator from '../../../../android/os/Parcelable/Creator';
import Class from '../../../../java/lang/Class';
import Parcel from '../../../../android/os/Parcel';
export default class WifiAwareNetworkInfo implements TransportInfo, Parcelable {
    public static class: Class<WifiAwareNetworkInfo>;
    public static CREATOR: Creator<any>;
    public constructor();
    public toString(): string;
    public getPeerIpv6Addr(): Inet6Address;
    public getPort(): number;
    public equals(param0: Object): boolean;
    public getTransportProtocol(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
    public hashCode(): number;
}
