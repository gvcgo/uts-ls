import List from '../../../java/util/List';
import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import NetworkEvent from '../../../android/app/admin/NetworkEvent';
import Parcel from '../../../android/os/Parcel';
export default class DnsEvent extends NetworkEvent implements Parcelable {
    public static class: Class<DnsEvent>;
    public static CREATOR: Creator<any>;
    public constructor();
    public toString(): string;
    public getHostname(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getInetAddresses(): List<any>;
    public getTotalResolvedAddressCount(): number;
    public describeContents(): number;
}
