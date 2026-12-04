import Parcelable from '../../../../android/os/Parcelable';
import WpsInfo from '../../../../android/net/wifi/WpsInfo';
import Creator from '../../../../android/os/Parcelable/Creator';
import Builder from '../../../../android/net/wifi/p2p/WifiP2pConfig/Builder';
import Class from '../../../../java/lang/Class';
import Parcel from '../../../../android/os/Parcel';
export default class WifiP2pConfig implements Parcelable {
    public static class: Class<WifiP2pConfig>;
    public wps: WpsInfo;
    public deviceAddress: string;
    public groupOwnerIntent: number;
    public static GROUP_OWNER_BAND_5GHZ: number;
    public static GROUP_OWNER_INTENT_AUTO: number;
    public static CREATOR: Creator<any>;
    public static GROUP_OWNER_INTENT_MAX: number;
    public static GROUP_OWNER_INTENT_MIN: number;
    public static GROUP_OWNER_BAND_AUTO: number;
    public static GROUP_OWNER_BAND_2GHZ: number;
    static Builder: typeof Builder;
    public constructor();
    public constructor(param0: WifiP2pConfig);
    public toString(): string;
    public getNetworkName(): string;
    public getGroupOwnerBand(): number;
    public describeContents(): number;
    public getNetworkId(): number;
    public getPassphrase(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
}
