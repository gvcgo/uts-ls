import Parcelable from '../../../../android/os/Parcelable';
import WifiP2pDevice from '../../../../android/net/wifi/p2p/WifiP2pDevice';
import Collection from '../../../../java/util/Collection';
import Creator from '../../../../android/os/Parcelable/Creator';
import Class from '../../../../java/lang/Class';
import Parcel from '../../../../android/os/Parcel';
export default class WifiP2pDeviceList implements Parcelable {
    public static class: Class<WifiP2pDeviceList>;
    public static CREATOR: Creator<any>;
    public constructor();
    public constructor(param0: WifiP2pDeviceList);
    public toString(): string;
    public getDeviceList(): Collection<any>;
    public writeToParcel(param0: Parcel, param1: number): void;
    public get(param0: string): WifiP2pDevice;
    public describeContents(): number;
}
