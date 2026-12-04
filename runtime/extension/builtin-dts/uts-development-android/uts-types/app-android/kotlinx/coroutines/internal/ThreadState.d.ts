import ThreadContextElement from '../../../kotlinx/coroutines/ThreadContextElement';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import CoroutineContext from '../../../kotlin/coroutines/CoroutineContext';
export default class ThreadState {
    public static class: Class<ThreadState>;
    public context: CoroutineContext;
    public constructor(param0: CoroutineContext, param1: number);
    public restore(param0: CoroutineContext): void;
    public append(param0: ThreadContextElement<any>, param1: Object | undefined): void;
}
