import Duration from '../../java/time/Duration';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Instant from '../../java/time/Instant';
import ZoneId from '../../java/time/ZoneId';
export default class Clock {
    public static class: Class<Clock>;
    protected constructor();
    public withZone(param0: ZoneId): Clock;
    public equals(param0: Object): boolean;
    public instant(): Instant;
    public millis(): number;
    public getZone(): ZoneId;
    public hashCode(): number;
    public static tickMinutes(param0: ZoneId): Clock;
    public static system(param0: ZoneId): Clock;
    public static offset(param0: Clock, param1: Duration): Clock;
    public static tick(param0: Clock, param1: Duration): Clock;
    public static tickSeconds(param0: ZoneId): Clock;
    public static fixed(param0: Instant, param1: ZoneId): Clock;
    public static systemDefaultZone(): Clock;
    public static systemUTC(): Clock;
}
