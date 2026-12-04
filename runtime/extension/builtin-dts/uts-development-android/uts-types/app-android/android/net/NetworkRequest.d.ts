import Parcelable from '../../android/os/Parcelable';
import Creator from '../../android/os/Parcelable/Creator';
import NetworkCapabilities from '../../android/net/NetworkCapabilities';
import Parcel from '../../android/os/Parcel';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import NetworkSpecifier from '../../android/net/NetworkSpecifier';
export default class NetworkRequest implements Parcelable {
    public static class: Class<NetworkRequest>;
    public static CREATOR: Creator<any>;
    public constructor();
    public toString(): string;
    public equals(param0: Object): boolean;
    public getNetworkSpecifier(): NetworkSpecifier;
    public getTransportTypes(): number[];
    public hasCapability(param0: number): boolean;
    public describeContents(): number;
    public canBeSatisfiedBy(param0: NetworkCapabilities): boolean;
    public hasTransport(param0: number): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public hashCode(): number;
    public getCapabilities(): number[];
}
