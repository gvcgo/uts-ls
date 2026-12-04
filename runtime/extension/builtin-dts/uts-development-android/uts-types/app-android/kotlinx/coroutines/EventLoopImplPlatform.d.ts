import Thread from '../../java/lang/Thread';
import DelayedTask from '../../kotlinx/coroutines/EventLoopImplBase/DelayedTask';
import Class from '../../java/lang/Class';
import EventLoop from '../../kotlinx/coroutines/EventLoop';
export default class EventLoopImplPlatform extends EventLoop {
    public static class: Class<EventLoopImplPlatform>;
    public constructor();
    protected reschedule(param0: number, param1: DelayedTask): void;
    protected unpark(): void;
    protected getThread(): Thread;
}
