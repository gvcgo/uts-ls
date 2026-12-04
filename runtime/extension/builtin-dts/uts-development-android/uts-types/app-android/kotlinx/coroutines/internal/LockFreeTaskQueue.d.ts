import List from '../../../java/util/List';
import AtomicReferenceFieldUpdater from '../../../java/util/concurrent/atomic/AtomicReferenceFieldUpdater';
import Object from '../../../java/lang/Object';
import Function1 from '../../../kotlin/jvm/functions/Function1';
import Class from '../../../java/lang/Class';
export default class LockFreeTaskQueue<E> {
    public static class: Class<LockFreeTaskQueue<any>>;
    public constructor(param0: boolean);
    public getSize(): number;
    public addLast(param0: Object): boolean;
    public removeFirstOrNull(): Object | undefined;
    public isEmpty(): boolean;
    public map<R>(param0: Function1<any>): List<any>;
    public close(): void;
    public isClosed(): boolean;
}
