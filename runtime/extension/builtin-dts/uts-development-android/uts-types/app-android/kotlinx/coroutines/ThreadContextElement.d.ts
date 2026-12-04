import Element from '../../kotlin/coroutines/CoroutineContext/Element';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import DefaultImpls from '../../kotlinx/coroutines/ThreadContextElement/DefaultImpls';
import CoroutineContext from '../../kotlin/coroutines/CoroutineContext';
export default interface ThreadContextElement<S> extends Element {
    static DefaultImpls: typeof DefaultImpls;
    restoreThreadContext(param0: CoroutineContext, param1: Object): void;
    updateThreadContext(param0: CoroutineContext): Object;
}
