import LockFreeLinkedListHead from '../../kotlinx/coroutines/internal/LockFreeLinkedListHead';
import Incomplete from '../../kotlinx/coroutines/Incomplete';
import Class from '../../java/lang/Class';
export default class NodeList extends LockFreeLinkedListHead implements Incomplete {
    public static class: Class<NodeList>;
    public constructor();
    public isActive(): boolean;
    public toString(): string;
    public getString(param0: string): string;
    public getList(): NodeList;
}
