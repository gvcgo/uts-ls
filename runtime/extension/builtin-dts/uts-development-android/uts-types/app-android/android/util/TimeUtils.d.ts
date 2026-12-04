import List from '../../java/util/List';
import TimeZone from '../../java/util/TimeZone';
import LocalTime from '../../java/time/LocalTime';
import Class from '../../java/lang/Class';
export default class TimeUtils {
    public static class: Class<TimeUtils>;
    public constructor();
    public static getTimeZoneDatabaseVersion(): string;
    public static getTimeZone(param0: number, param1: boolean, param2: number, param3: string): TimeZone;
    public static getTimeZoneIdsForCountryCode(param0: string): List<any>;
    public static isTimeBetween(param0: LocalTime, param1: LocalTime, param2: LocalTime): boolean;
}
