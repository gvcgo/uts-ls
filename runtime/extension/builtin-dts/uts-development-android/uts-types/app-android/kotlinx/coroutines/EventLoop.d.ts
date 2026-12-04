import DispatchedTask from '../../kotlinx/coroutines/DispatchedTask';
import ArrayQueue from '../../kotlinx/coroutines/internal/ArrayQueue';
import Class from '../../java/lang/Class';
import CoroutineDispatcher from '../../kotlinx/coroutines/CoroutineDispatcher';
export default class EventLoop extends CoroutineDispatcher {
    public static class: Class<EventLoop>;
    public constructor();
    public shouldBeProcessedFromContext(): boolean;
    public isUnconfinedLoopActive(): boolean;
    public isUnconfinedQueueEmpty(): boolean;
    public processUnconfinedEvent(): boolean;
    protected isEmpty(): boolean;
    public processNextEvent(): number;
    public isActive(): boolean;
    protected getNextTime(): number;
    public decrementUseCount(param0: boolean): void;
    public incrementUseCount(param0: boolean): void;
    public limitedParallelism(param0: number): CoroutineDispatcher;
    public shutdown(): void;
    public dispatchUnconfined(param0: DispatchedTask<any>): void;
}
