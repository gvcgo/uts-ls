import ThreadSafeHeapNode from '../../../kotlinx/coroutines/internal/ThreadSafeHeapNode';
import DelayedTaskQueue from '../../../kotlinx/coroutines/EventLoopImplBase/DelayedTaskQueue';
import EventLoopImplBase from '../../../kotlinx/coroutines/EventLoopImplBase';
import ThreadSafeHeap from '../../../kotlinx/coroutines/internal/ThreadSafeHeap';
import Runnable from '../../../java/lang/Runnable';
import DisposableHandle from '../../../kotlinx/coroutines/DisposableHandle';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Comparable from '../../../java/lang/Comparable';
export default class DelayedTask implements Runnable, Comparable, DisposableHandle, ThreadSafeHeapNode {
    public static class: Class<DelayedTask>;
    public nanoTime: number;
    public constructor(param0: number);
    public timeToExecute(param0: number): boolean;
    public toString(): string;
    public setIndex(param0: number): void;
    public dispose(): void;
    public compareTo(param0: DelayedTask): number;
    public scheduleTask(param0: number, param1: DelayedTaskQueue, param2: EventLoopImplBase): number;
    public getIndex(): number;
    public getHeap(): ThreadSafeHeap<any> | undefined;
    public setHeap(param0: ThreadSafeHeap<any> | undefined): void;
    public compareTo(param0: Object): number;
}
