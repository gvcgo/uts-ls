import ThreadSafeHeap from '../../../kotlinx/coroutines/internal/ThreadSafeHeap';
import Class from '../../../java/lang/Class';
export default class DelayedTaskQueue extends ThreadSafeHeap {
    public static class: Class<DelayedTaskQueue>;
    public timeNow: number;
    public constructor(param0: number);
}
