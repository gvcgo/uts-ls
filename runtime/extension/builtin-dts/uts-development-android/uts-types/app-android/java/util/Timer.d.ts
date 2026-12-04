import Date from '../../java/util/Date';
import Class from '../../java/lang/Class';
import TimerTask from '../../java/util/TimerTask';
export default class Timer {
    public static class: Class<Timer>;
    public constructor();
    public constructor(param0: boolean);
    public constructor(param0: string);
    public constructor(param0: string, param1: boolean);
    public purge(): number;
    public scheduleAtFixedRate(param0: TimerTask, param1: number, param2: number): void;
    public schedule(param0: TimerTask, param1: Date): void;
    public schedule(param0: TimerTask, param1: number, param2: number): void;
    public schedule(param0: TimerTask, param1: Date, param2: number): void;
    public scheduleAtFixedRate(param0: TimerTask, param1: Date, param2: number): void;
    public schedule(param0: TimerTask, param1: number): void;
    public cancel(): void;
}
