import List from '../../../java/util/List';
import UsageEvents from '../../../android/app/usage/UsageEvents';
import Map from '../../../java/util/Map';
import Class from '../../../java/lang/Class';
export default class UsageStatsManager {
    public static class: Class<UsageStatsManager>;
    public static STANDBY_BUCKET_RESTRICTED: number;
    public static STANDBY_BUCKET_RARE: number;
    public static STANDBY_BUCKET_ACTIVE: number;
    public static STANDBY_BUCKET_FREQUENT: number;
    public static INTERVAL_BEST: number;
    public static STANDBY_BUCKET_WORKING_SET: number;
    public static INTERVAL_MONTHLY: number;
    public static INTERVAL_YEARLY: number;
    public static INTERVAL_DAILY: number;
    public static INTERVAL_WEEKLY: number;
    public constructor();
    public queryAndAggregateUsageStats(param0: number, param1: number): Map<any, any>;
    public queryEventsForSelf(param0: number, param1: number): UsageEvents;
    public queryUsageStats(param0: number, param1: number, param2: number): List<any>;
    public queryEventStats(param0: number, param1: number, param2: number): List<any>;
    public queryConfigurations(param0: number, param1: number, param2: number): List<any>;
    public queryEvents(param0: number, param1: number): UsageEvents;
    public getAppStandbyBucket(): number;
    public isAppInactive(param0: string): boolean;
}
