import { TimeUnit } from '../../java/util/concurrent/TimeUnit';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default interface AccountManagerFuture<V> {
    isDone(): boolean;
    isCancelled(): boolean;
    cancel(param0: boolean): boolean;
    getResult(param0: number, param1: TimeUnit): Object;
    getResult(): Object;
}
