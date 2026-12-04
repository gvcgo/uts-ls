import LockFreeLinkedListHead from '../../../../kotlinx/coroutines/internal/LockFreeLinkedListHead';
import RemoveFirstDesc from '../../../../kotlinx/coroutines/internal/LockFreeLinkedListNode/RemoveFirstDesc';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import PrepareOp from '../../../../kotlinx/coroutines/internal/LockFreeLinkedListNode/PrepareOp';
import LockFreeLinkedListNode from '../../../../kotlinx/coroutines/internal/LockFreeLinkedListNode';
export default class TryPollDesc<E> extends RemoveFirstDesc {
    public static class: Class<TryPollDesc<any>>;
    public constructor(param0: LockFreeLinkedListHead);
    public onPrepare(param0: PrepareOp): Object | undefined;
    public onRemoved(param0: LockFreeLinkedListNode): void;
    protected failure(param0: LockFreeLinkedListNode): Object | undefined;
}
