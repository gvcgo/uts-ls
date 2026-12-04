import AtomicReferenceFieldUpdater from '../../../java/util/concurrent/atomic/AtomicReferenceFieldUpdater';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Function0 from '../../../kotlin/jvm/functions/Function0';
export default class ConcurrentLinkedListNode<N> {
    public static class: Class<ConcurrentLinkedListNode<any>>;
    public constructor(param0: ConcurrentLinkedListNode<any> | undefined);
    public cleanPrev(): void;
    public getNext(): ConcurrentLinkedListNode<any> | undefined;
    public markAsClosed(): boolean;
    public remove(): void;
    public getPrev(): ConcurrentLinkedListNode<any> | undefined;
    public getRemoved(): boolean;
    public nextOrIfClosed(param0: Function0<any>): ConcurrentLinkedListNode<any> | undefined;
    public trySetNext(param0: ConcurrentLinkedListNode<any>): boolean;
    public isTail(): boolean;
}
