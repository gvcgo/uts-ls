import Continuation from '../../../kotlin/coroutines/Continuation';
import DefaultImpls from '../../../kotlinx/coroutines/sync/Mutex/DefaultImpls';
import SelectClause2 from '../../../kotlinx/coroutines/selects/SelectClause2';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default interface Mutex {
    static DefaultImpls: typeof DefaultImpls;
    isLocked(): boolean;
    holdsLock(param0: Object): boolean;
    getOnLock(): SelectClause2<any, any>;
    tryLock(param0: Object | undefined): boolean;
    lock(param0: Object | undefined, param1: Continuation<any>): Object | undefined;
    unlock(param0: Object | undefined): void;
}
