import UsageCallback from '../../../android/app/usage/NetworkStatsManager/UsageCallback';
import Handler from '../../../android/os/Handler';
import NetworkStats from '../../../android/app/usage/NetworkStats';
import Class from '../../../java/lang/Class';
import Bucket from '../../../android/app/usage/NetworkStats/Bucket';
export default class NetworkStatsManager {
    public static class: Class<NetworkStatsManager>;
    static UsageCallback: typeof UsageCallback;
    public constructor();
    public unregisterUsageCallback(param0: UsageCallback): void;
    public querySummary(param0: number, param1: string, param2: number, param3: number): NetworkStats;
    public queryDetailsForUid(param0: number, param1: string, param2: number, param3: number, param4: number): NetworkStats;
    public registerUsageCallback(param0: number, param1: string, param2: number, param3: UsageCallback, param4: Handler): void;
    public querySummaryForDevice(param0: number, param1: string, param2: number, param3: number): Bucket;
    public queryDetailsForUidTagState(param0: number, param1: string, param2: number, param3: number, param4: number, param5: number, param6: number): NetworkStats;
    public registerUsageCallback(param0: number, param1: string, param2: number, param3: UsageCallback): void;
    public queryDetails(param0: number, param1: string, param2: number, param3: number): NetworkStats;
    public querySummaryForUser(param0: number, param1: string, param2: number, param3: number): Bucket;
    public queryDetailsForUidTag(param0: number, param1: string, param2: number, param3: number, param4: number, param5: number): NetworkStats;
}
