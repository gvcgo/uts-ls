import ThreadSafeHeapNode from '../../../kotlinx/coroutines/internal/ThreadSafeHeapNode';
import Function1 from '../../../kotlin/jvm/functions/Function1';
import Class from '../../../java/lang/Class';
export default class ThreadSafeHeap<T> {
    public static class: Class<ThreadSafeHeap<any>>;
    public constructor();
    public isEmpty(): boolean;
    public removeFirstOrNull(): ThreadSafeHeapNode | undefined;
    public addImpl(param0: ThreadSafeHeapNode): void;
    public removeAtImpl(param0: number): ThreadSafeHeapNode;
    public peek(): ThreadSafeHeapNode | undefined;
    public getSize(): number;
    public addLastIf(param0: ThreadSafeHeapNode, param1: Function1<any>): boolean;
    public removeFirstIf(param0: Function1<any>): ThreadSafeHeapNode | undefined;
    public remove(param0: ThreadSafeHeapNode): boolean;
    public addLast(param0: ThreadSafeHeapNode): void;
    public clear(): void;
    public firstImpl(): ThreadSafeHeapNode | undefined;
}
