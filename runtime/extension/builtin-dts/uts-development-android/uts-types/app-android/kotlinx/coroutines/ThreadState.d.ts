import Throwable from '../../java/lang/Throwable';
import DisposableHandle from '../../kotlinx/coroutines/DisposableHandle';
import Void from '../../java/lang/Void';
import AtomicIntegerFieldUpdater from '../../java/util/concurrent/atomic/AtomicIntegerFieldUpdater';
import Job from '../../kotlinx/coroutines/Job';
import Thread from '../../java/lang/Thread';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Function1 from '../../kotlin/jvm/functions/Function1';
export default class ThreadState implements Function1 {
    public static class: Class<ThreadState>;
    public constructor(param0: Job);
    public invoke(param0: Throwable | undefined): void;
    public invoke(param0: Object): Object;
    public setup(): void;
    public clearInterrupt(): void;
}
