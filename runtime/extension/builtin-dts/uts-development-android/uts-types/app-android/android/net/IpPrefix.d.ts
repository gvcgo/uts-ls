import Parcelable from '../../android/os/Parcelable';
import Creator from '../../android/os/Parcelable/Creator';
import Parcel from '../../android/os/Parcel';
import InetAddress from '../../java/net/InetAddress';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class IpPrefix implements Parcelable {
    public static class: Class<IpPrefix>;
    public static CREATOR: Creator<any>;
    public constructor();
    public toString(): string;
    public equals(param0: Object): boolean;
    public getRawAddress(): number[];
    public getAddress(): InetAddress;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getPrefixLength(): number;
    public contains(param0: InetAddress): boolean;
    public describeContents(): number;
    public hashCode(): number;
}
