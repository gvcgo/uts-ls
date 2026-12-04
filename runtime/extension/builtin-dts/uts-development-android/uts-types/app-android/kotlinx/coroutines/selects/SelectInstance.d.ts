import DisposableHandle from '../../../kotlinx/coroutines/DisposableHandle';
import Throwable from '../../../java/lang/Throwable';
import Continuation from '../../../kotlin/coroutines/Continuation';
import AtomicDesc from '../../../kotlinx/coroutines/internal/AtomicDesc';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import PrepareOp from '../../../kotlinx/coroutines/internal/LockFreeLinkedListNode/PrepareOp';
export default interface SelectInstance<R> {
    trySelectOther(param0: PrepareOp | undefined): Object | undefined;
    getCompletion(): Continuation<any>;
    performAtomicTrySelect(param0: AtomicDesc): Object | undefined;
    disposeOnSelect(param0: DisposableHandle): void;
    isSelected(): boolean;
    trySelect(): boolean;
    resumeSelectWithException(param0: Throwable): void;
}
