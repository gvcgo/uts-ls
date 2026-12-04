import Builder from '../../../../android/net/wifi/aware/WifiAwareNetworkSpecifier/Builder';
import Parcelable from '../../../../android/os/Parcelable';
import Object from '../../../../java/lang/Object';
import Creator from '../../../../android/os/Parcelable/Creator';
import Class from '../../../../java/lang/Class';
import NetworkSpecifier from '../../../../android/net/NetworkSpecifier';
import Parcel from '../../../../android/os/Parcel';
export default class WifiAwareNetworkSpecifier extends NetworkSpecifier implements Parcelable {
    public static class: Class<WifiAwareNetworkSpecifier>;
    public static CREATOR: Creator<any>;
    static Builder: typeof Builder;
    public constructor();
    public toString(): string;
    public equals(param0: Object): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
    public canBeSatisfiedBy(param0: NetworkSpecifier): boolean;
    public hashCode(): number;
}
