import AtomicDesc from '../../../../kotlinx/coroutines/internal/AtomicDesc';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import AtomicOp from '../../../../kotlinx/coroutines/internal/AtomicOp';
import LockFreeLinkedListNode from '../../../../kotlinx/coroutines/internal/LockFreeLinkedListNode';
import PrepareOp from '../../../../kotlinx/coroutines/internal/LockFreeLinkedListNode/PrepareOp';
import OpDescriptor from '../../../../kotlinx/coroutines/internal/OpDescriptor';
export default class AbstractAtomicDesc extends AtomicDesc {
    public static class: Class<AbstractAtomicDesc>;
    public constructor();
    protected retry(param0: LockFreeLinkedListNode, param1: Object): boolean;
    public onPrepare(param0: PrepareOp): Object | undefined;
    public updatedNext(param0: LockFreeLinkedListNode, param1: LockFreeLinkedListNode): Object;
    public onRemoved(param0: LockFreeLinkedListNode): void;
    protected getAffectedNode(): LockFreeLinkedListNode | undefined;
    public finishPrepare(param0: PrepareOp): void;
    public prepare(param0: AtomicOp<any>): Object | undefined;
    protected getOriginalNext(): LockFreeLinkedListNode | undefined;
    protected failure(param0: LockFreeLinkedListNode): Object | undefined;
    protected finishOnSuccess(param0: LockFreeLinkedListNode, param1: LockFreeLinkedListNode): void;
    public complete(param0: AtomicOp<any>, param1: Object | undefined): void;
    protected takeAffectedNode(param0: OpDescriptor): LockFreeLinkedListNode | undefined;
}
