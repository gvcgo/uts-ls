import Throwable from '../../java/lang/Throwable';
import Class from '../../java/lang/Class';
import Function1 from '../../kotlin/jvm/functions/Function1';
import LockFreeLinkedListNode from '../../kotlinx/coroutines/internal/LockFreeLinkedListNode';
export default class CompletionHandlerBase extends LockFreeLinkedListNode implements Function1 {
    public static class: Class<CompletionHandlerBase>;
    public constructor();
    public invoke(param0: Throwable | undefined): void;
}
