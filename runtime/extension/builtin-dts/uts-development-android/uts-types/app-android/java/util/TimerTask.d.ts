import Class from '../../java/lang/Class';
import Runnable from '../../java/lang/Runnable';
export default class TimerTask implements Runnable {
    public static class: Class<TimerTask>;
    protected constructor();
    public scheduledExecutionTime(): number;
    public run(): void;
    public cancel(): boolean;
}
