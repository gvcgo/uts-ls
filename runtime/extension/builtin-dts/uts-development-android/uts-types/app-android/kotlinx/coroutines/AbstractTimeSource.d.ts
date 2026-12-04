import Thread from '../../java/lang/Thread';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Runnable from '../../java/lang/Runnable';
export default class AbstractTimeSource {
    public static class: Class<AbstractTimeSource>;
    public constructor();
    public nanoTime(): number;
    public wrapTask(param0: Runnable): Runnable;
    public trackTask(): void;
    public parkNanos(param0: Object, param1: number): void;
    public unTrackTask(): void;
    public unpark(param0: Thread): void;
    public unregisterTimeLoopThread(): void;
    public currentTimeMillis(): number;
    public registerTimeLoopThread(): void;
}
