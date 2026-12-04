import Continuation from '../../../kotlin/coroutines/Continuation';
import SelectInstance from '../../../kotlinx/coroutines/selects/SelectInstance';
import AtomicReferenceFieldUpdater from '../../../java/util/concurrent/atomic/AtomicReferenceFieldUpdater';
import SelectClause2 from '../../../kotlinx/coroutines/selects/SelectClause2';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Function2 from '../../../kotlin/jvm/functions/Function2';
import Mutex from '../../../kotlinx/coroutines/sync/Mutex';
export default class MutexImpl implements Mutex, SelectClause2 {
    public static class: Class<MutexImpl>;
    public _state: Object;
    public static _state$FU: AtomicReferenceFieldUpdater<any, any>;
    public constructor(param0: boolean);
    public toString(): string;
    public lock(param0: Object | undefined, param1: Continuation<any>): Object | undefined;
    public registerSelectClause2<R>(param0: SelectInstance<any>, param1: Object | undefined, param2: Function2<any>): void;
    public unlock(param0: Object | undefined): void;
    public isLocked(): boolean;
    public holdsLock(param0: Object): boolean;
    public getOnLock(): SelectClause2<any, any>;
    public tryLock(param0: Object | undefined): boolean;
}
