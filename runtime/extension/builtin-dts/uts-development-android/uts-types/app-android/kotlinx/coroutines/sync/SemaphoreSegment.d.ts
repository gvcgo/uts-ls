import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Segment from '../../../kotlinx/coroutines/internal/Segment';
import AtomicReferenceArray from '../../../java/util/concurrent/atomic/AtomicReferenceArray';
export default class SemaphoreSegment extends Segment {
    public static class: Class<SemaphoreSegment>;
    public acquirers: AtomicReferenceArray<any>;
    public constructor(param0: number, param1: SemaphoreSegment | undefined, param2: number);
    public getAndSet(param0: number, param1: Object | undefined): Object | undefined;
    public toString(): string;
    public getMaxSlots(): number;
    public get(param0: number): Object | undefined;
    public cas(param0: number, param1: Object | undefined, param2: Object | undefined): boolean;
    public cancel(param0: number): void;
    public set(param0: number, param1: Object | undefined): void;
}
