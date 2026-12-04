import AwareResources from '../../../../android/net/wifi/aware/AwareResources';
import Handler from '../../../../android/os/Handler';
import IdentityChangedListener from '../../../../android/net/wifi/aware/IdentityChangedListener';
import AttachCallback from '../../../../android/net/wifi/aware/AttachCallback';
import Class from '../../../../java/lang/Class';
import Characteristics from '../../../../android/net/wifi/aware/Characteristics';
export default class WifiAwareManager {
    public static class: Class<WifiAwareManager>;
    public static WIFI_AWARE_DISCOVERY_LOST_REASON_UNKNOWN: number;
    public static WIFI_AWARE_DATA_PATH_ROLE_INITIATOR: number;
    public static WIFI_AWARE_DATA_PATH_ROLE_RESPONDER: number;
    public static WIFI_AWARE_DISCOVERY_LOST_REASON_PEER_NOT_VISIBLE: number;
    public static ACTION_WIFI_AWARE_STATE_CHANGED: string;
    public constructor();
    public isInstantCommunicationModeEnabled(): boolean;
    public attach(param0: AttachCallback, param1: Handler): void;
    public isDeviceAttached(): boolean;
    public attach(param0: AttachCallback, param1: IdentityChangedListener, param2: Handler): void;
    public getAvailableAwareResources(): AwareResources;
    public isAvailable(): boolean;
    public getCharacteristics(): Characteristics;
}
