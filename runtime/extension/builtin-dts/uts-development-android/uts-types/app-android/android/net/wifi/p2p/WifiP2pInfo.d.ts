import InetAddress from '../../../../java/net/InetAddress';
import Parcelable from '../../../../android/os/Parcelable';
import Creator from '../../../../android/os/Parcelable/Creator';
import Class from '../../../../java/lang/Class';
import Parcel from '../../../../android/os/Parcel';
export default class WifiP2pInfo implements Parcelable {
    public static class: Class<WifiP2pInfo>;
    public groupFormed: boolean;
    public isGroupOwner: boolean;
    public groupOwnerAddress: InetAddress;
    public static CREATOR: Creator<any>;
    public constructor();
    public constructor(param0: WifiP2pInfo);
    public toString(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
}
