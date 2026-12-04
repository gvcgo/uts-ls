import InetAddress from '../../java/net/InetAddress';
import Parcelable from '../../android/os/Parcelable';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class LinkAddress implements Parcelable {
    public static class: Class<LinkAddress>;
    public static CREATOR: Creator<any>;
    public constructor();
    public toString(): string;
    public equals(param0: Object): boolean;
    public getFlags(): number;
    public getAddress(): InetAddress;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getPrefixLength(): number;
    public describeContents(): number;
    public hashCode(): number;
    public getScope(): number;
}
