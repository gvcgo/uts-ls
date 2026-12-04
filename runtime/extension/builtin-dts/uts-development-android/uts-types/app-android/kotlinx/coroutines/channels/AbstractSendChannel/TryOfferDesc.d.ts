import LockFreeLinkedListHead from '../../../../kotlinx/coroutines/internal/LockFreeLinkedListHead';
import RemoveFirstDesc from '../../../../kotlinx/coroutines/internal/LockFreeLinkedListNode/RemoveFirstDesc';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import PrepareOp from '../../../../kotlinx/coroutines/internal/LockFreeLinkedListNode/PrepareOp';
import LockFreeLinkedListNode from '../../../../kotlinx/coroutines/internal/LockFreeLinkedListNode';
export default class TryOfferDesc<E> extends RemoveFirstDesc {
    public static class: Class<TryOfferDesc<any>>;
    public element: Object;
    public constructor(param0: Object, param1: LockFreeLinkedListHead);
    public onPrepare(param0: PrepareOp): Object | undefined;
    protected failure(param0: LockFreeLinkedListNode): Object | undefined;
}
