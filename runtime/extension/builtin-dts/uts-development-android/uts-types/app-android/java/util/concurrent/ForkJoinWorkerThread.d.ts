import Throwable from '../../../java/lang/Throwable';
import ForkJoinPool from '../../../java/util/concurrent/ForkJoinPool';
import Thread from '../../../java/lang/Thread';
import Class from '../../../java/lang/Class';
export default class ForkJoinWorkerThread extends Thread {
    public static class: Class<ForkJoinWorkerThread>;
    protected constructor(param0: ForkJoinPool);
    protected onTermination(param0: Throwable): void;
    public run(): void;
    protected onStart(): void;
    public getPoolIndex(): number;
    public getPool(): ForkJoinPool;
}
