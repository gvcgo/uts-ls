import { TimeUnit } from '../../../java/util/concurrent/TimeUnit';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default interface Future<V> {
    isDone(): boolean;
    get(param0: number, param1: TimeUnit): Object;
    isCancelled(): boolean;
    cancel(param0: boolean): boolean;
    get(): Object;
}
