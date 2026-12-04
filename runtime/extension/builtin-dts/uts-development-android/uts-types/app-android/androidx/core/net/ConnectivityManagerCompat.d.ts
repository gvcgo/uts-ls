import ConnectivityManager from '../../../android/net/ConnectivityManager';
import RestrictBackgroundStatus from '../../../androidx/core/net/ConnectivityManagerCompat/RestrictBackgroundStatus';
import NetworkInfo from '../../../android/net/NetworkInfo';
import Intent from '../../../android/content/Intent';
import Class from '../../../java/lang/Class';
export default class ConnectivityManagerCompat {
    public static class: Class<ConnectivityManagerCompat>;
    public static RESTRICT_BACKGROUND_STATUS_WHITELISTED: number;
    public static RESTRICT_BACKGROUND_STATUS_ENABLED: number;
    public static RESTRICT_BACKGROUND_STATUS_DISABLED: number;
    static RestrictBackgroundStatus: typeof RestrictBackgroundStatus;
    public static getRestrictBackgroundStatus(param0: ConnectivityManager): number;
    public static isActiveNetworkMetered(param0: ConnectivityManager): boolean;
    public static getNetworkInfoFromBroadcast(param0: ConnectivityManager, param1: Intent): NetworkInfo;
}
