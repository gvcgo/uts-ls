import AtomicIntegerFieldUpdater from '../../../java/util/concurrent/atomic/AtomicIntegerFieldUpdater';
import ConcurrentLinkedListNode from '../../../kotlinx/coroutines/internal/ConcurrentLinkedListNode';
import Class from '../../../java/lang/Class';
export default class Segment<S> extends ConcurrentLinkedListNode {
    public static class: Class<Segment<any>>;
    public constructor(param0: number, param1: Segment<any> | undefined, param2: number);
    public getId(): number;
    public getRemoved(): boolean;
    public getMaxSlots(): number;
    public onSlotCleaned(): void;
}
