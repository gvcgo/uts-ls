import Throwable from '../../java/lang/Throwable';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import BeforeResumeCancelHandler from '../../kotlinx/coroutines/BeforeResumeCancelHandler';
import LockFreeLinkedListNode from '../../kotlinx/coroutines/internal/LockFreeLinkedListNode';
export default class RemoveOnCancel extends BeforeResumeCancelHandler {
    public static class: Class<RemoveOnCancel>;
    public constructor(param0: LockFreeLinkedListNode);
    public toString(): string;
    public invoke(param0: Throwable | undefined): void;
    public invoke(param0: Object): Object;
}
