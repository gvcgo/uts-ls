import AlarmManager from '../../../android/app/AlarmManager';
import Class from '../../../java/lang/Class';
import PendingIntent from '../../../android/app/PendingIntent';
export default class AlarmManagerCompat {
    public static class: Class<AlarmManagerCompat>;
    public static setAlarmClock(param0: AlarmManager, param1: number, param2: PendingIntent, param3: PendingIntent): void;
    public static setAndAllowWhileIdle(param0: AlarmManager, param1: number, param2: number, param3: PendingIntent): void;
    public static setExact(param0: AlarmManager, param1: number, param2: number, param3: PendingIntent): void;
    public static setExactAndAllowWhileIdle(param0: AlarmManager, param1: number, param2: number, param3: PendingIntent): void;
}
