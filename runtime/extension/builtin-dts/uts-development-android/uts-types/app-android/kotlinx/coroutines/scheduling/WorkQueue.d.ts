import AtomicIntegerFieldUpdater from '../../../java/util/concurrent/atomic/AtomicIntegerFieldUpdater';
import GlobalQueue from '../../../kotlinx/coroutines/scheduling/GlobalQueue';
import AtomicReferenceFieldUpdater from '../../../java/util/concurrent/atomic/AtomicReferenceFieldUpdater';
import Task from '../../../kotlinx/coroutines/scheduling/Task';
import AtomicReferenceArray from '../../../java/util/concurrent/atomic/AtomicReferenceArray';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class WorkQueue {
    public static class: Class<WorkQueue>;
    public constructor();
    public poll(): Task | undefined;
    public add(param0: Task, param1: boolean): Task | undefined;
    public tryStealFrom(param0: WorkQueue): number;
    public tryStealBlockingFrom(param0: WorkQueue): number;
    public offloadAllWorkTo(param0: GlobalQueue): void;
}
