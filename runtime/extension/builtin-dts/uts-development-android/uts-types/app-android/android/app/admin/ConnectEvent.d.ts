import InetAddress from '../../../java/net/InetAddress';
import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import NetworkEvent from '../../../android/app/admin/NetworkEvent';
import Parcel from '../../../android/os/Parcel';
export default class ConnectEvent extends NetworkEvent implements Parcelable {
    public static class: Class<ConnectEvent>;
    public static CREATOR: Creator<any>;
    public constructor();
    public toString(): string;
    public getPort(): number;
    public getInetAddress(): InetAddress;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
}
