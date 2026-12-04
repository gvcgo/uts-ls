import Parcelable from '../../../../android/os/Parcelable';
import WifiP2pDevice from '../../../../android/net/wifi/p2p/WifiP2pDevice';
import Collection from '../../../../java/util/Collection';
import Creator from '../../../../android/os/Parcelable/Creator';
import Class from '../../../../java/lang/Class';
import Parcel from '../../../../android/os/Parcel';
export default class WifiP2pGroup implements Parcelable {
    public static class: Class<WifiP2pGroup>;
    public static NETWORK_ID_PERSISTENT: number;
    public static CREATOR: Creator<any>;
    public static NETWORK_ID_TEMPORARY: number;
    public constructor();
    public constructor(param0: WifiP2pGroup);
    public getInterface(): string;
    public toString(): string;
    public getNetworkName(): string;
    public getOwner(): WifiP2pDevice;
    public describeContents(): number;
    public getFrequency(): number;
    public isGroupOwner(): boolean;
    public getNetworkId(): number;
    public getPassphrase(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getClientList(): Collection<any>;
}
