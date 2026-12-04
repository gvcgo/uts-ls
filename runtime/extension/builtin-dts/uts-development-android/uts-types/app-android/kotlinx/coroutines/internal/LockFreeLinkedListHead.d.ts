import Void from '../../../java/lang/Void';
import Function1 from '../../../kotlin/jvm/functions/Function1';
import Class from '../../../java/lang/Class';
import LockFreeLinkedListNode from '../../../kotlinx/coroutines/internal/LockFreeLinkedListNode';
export default class LockFreeLinkedListHead extends LockFreeLinkedListNode {
    public static class: Class<LockFreeLinkedListHead>;
    public constructor();
    protected nextIfRemoved(): LockFreeLinkedListNode | undefined;
    public isEmpty(): boolean;
    public isRemoved(): boolean;
    public remove(): boolean;
    public remove(): Void;
    public forEach<T>(param0: Function1<any>): void;
}
