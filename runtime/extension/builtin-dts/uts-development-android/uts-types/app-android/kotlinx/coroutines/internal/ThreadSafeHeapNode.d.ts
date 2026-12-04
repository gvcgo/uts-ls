import ThreadSafeHeap from '../../../kotlinx/coroutines/internal/ThreadSafeHeap';
import Class from '../../../java/lang/Class';
export default interface ThreadSafeHeapNode {
    getHeap(): ThreadSafeHeap<any> | undefined;
    setIndex(param0: number): void;
    setHeap(param0: ThreadSafeHeap<any> | undefined): void;
    getIndex(): number;
}
