import Thread from '../../java/lang/Thread';
import EventLoopImplBase from '../../kotlinx/coroutines/EventLoopImplBase';
import Class from '../../java/lang/Class';
export default class BlockingEventLoop extends EventLoopImplBase {
    public static class: Class<BlockingEventLoop>;
    public constructor(param0: Thread);
    protected getThread(): Thread;
}
