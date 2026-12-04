import Parcelable from '../../../android/os/Parcelable';
import Builder from '../../../android/net/wifi/WifiNetworkSpecifier/Builder';
import Object from '../../../java/lang/Object';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import NetworkSpecifier from '../../../android/net/NetworkSpecifier';
import Parcel from '../../../android/os/Parcel';
export default class WifiNetworkSpecifier extends NetworkSpecifier implements Parcelable {
    public static class: Class<WifiNetworkSpecifier>;
    public static CREATOR: Creator<any>;
    static Builder: typeof Builder;
    public constructor();
    public toString(): string;
    public redact(): NetworkSpecifier;
    public getBand(): number;
    public equals(param0: Object): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
    public hashCode(): number;
    public canBeSatisfiedBy(param0: NetworkSpecifier): boolean;
}
