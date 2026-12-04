import InetAddress from '../../java/net/InetAddress';
import Parcelable from '../../android/os/Parcelable';
import IpPrefix from '../../android/net/IpPrefix';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class RouteInfo implements Parcelable {
    public static class: Class<RouteInfo>;
    public static CREATOR: Creator<any>;
    public constructor();
    public getInterface(): string;
    public toString(): string;
    public equals(param0: Object): boolean;
    public getDestination(): IpPrefix;
    public hasGateway(): boolean;
    public getGateway(): InetAddress;
    public describeContents(): number;
    public matches(param0: InetAddress): boolean;
    public isDefaultRoute(): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public hashCode(): number;
}
