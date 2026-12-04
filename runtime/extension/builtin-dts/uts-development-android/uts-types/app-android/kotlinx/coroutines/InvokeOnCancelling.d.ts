import Throwable from '../../java/lang/Throwable';
import AtomicIntegerFieldUpdater from '../../java/util/concurrent/atomic/AtomicIntegerFieldUpdater';
import JobCancellingNode from '../../kotlinx/coroutines/JobCancellingNode';
import Function1 from '../../kotlin/jvm/functions/Function1';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class InvokeOnCancelling extends JobCancellingNode {
    public static class: Class<InvokeOnCancelling>;
    public constructor(param0: Function1<any>);
    public invoke(param0: Throwable | undefined): void;
    public invoke(param0: Object): Object;
}
