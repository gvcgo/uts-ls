import RangingRequest from '../../../../android/net/wifi/rtt/RangingRequest';
import Executor from '../../../../java/util/concurrent/Executor';
import RangingResultCallback from '../../../../android/net/wifi/rtt/RangingResultCallback';
import Class from '../../../../java/lang/Class';
export default class WifiRttManager {
    public static class: Class<WifiRttManager>;
    public static ACTION_WIFI_RTT_STATE_CHANGED: string;
    public constructor();
    public startRanging(param0: RangingRequest, param1: Executor, param2: RangingResultCallback): void;
    public isAvailable(): boolean;
}
