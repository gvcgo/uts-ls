import Clock from '../../java/time/Clock';
import Class from '../../java/lang/Class';
export default class SystemClock {
    public static class: Class<SystemClock>;
    public static sleep(param0: number): void;
    public static elapsedRealtimeNanos(): number;
    public static elapsedRealtime(): number;
    public static uptimeMillis(): number;
    public static setCurrentTimeMillis(param0: number): boolean;
    public static currentGnssTimeClock(): Clock;
    public static currentThreadTimeMillis(): number;
}
