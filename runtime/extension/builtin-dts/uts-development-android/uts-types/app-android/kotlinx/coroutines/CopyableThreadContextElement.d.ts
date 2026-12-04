import DefaultImpls from '../../kotlinx/coroutines/CopyableThreadContextElement/DefaultImpls';
import ThreadContextElement from '../../kotlinx/coroutines/ThreadContextElement';
import Element from '../../kotlin/coroutines/CoroutineContext/Element';
import Class from '../../java/lang/Class';
import CoroutineContext from '../../kotlin/coroutines/CoroutineContext';
export default interface CopyableThreadContextElement<S> extends ThreadContextElement {
    static DefaultImpls: typeof DefaultImpls;
    mergeForChild(param0: Element): CoroutineContext;
    copyForChild(): CopyableThreadContextElement<any>;
}
