import Class from '../../../../java/lang/Class';
import LocalOnlyHotspotReservation from '../../../../android/net/wifi/WifiManager/LocalOnlyHotspotReservation';
export default class LocalOnlyHotspotCallback {
    public static class: Class<LocalOnlyHotspotCallback>;
    public static ERROR_INCOMPATIBLE_MODE: number;
    public static ERROR_TETHERING_DISALLOWED: number;
    public static ERROR_NO_CHANNEL: number;
    public static ERROR_GENERIC: number;
    public constructor();
    public onStarted(param0: LocalOnlyHotspotReservation): void;
    public onFailed(param0: number): void;
    public onStopped(): void;
}
