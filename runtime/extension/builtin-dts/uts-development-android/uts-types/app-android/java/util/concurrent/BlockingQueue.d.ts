import { TimeUnit } from '../../../java/util/concurrent/TimeUnit';
import Collection from '../../../java/util/Collection';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Queue from '../../../java/util/Queue';
export default interface BlockingQueue<E> extends Queue {
    contains(param0: Object): boolean;
    drainTo(param0: Collection<any>): number;
    add(param0: Object): boolean;
    take(): Object;
    remove(param0: Object): boolean;
    drainTo(param0: Collection<any>, param1: number): number;
    offer(param0: Object, param1: number, param2: TimeUnit): boolean;
    put(param0: Object): void;
    remainingCapacity(): number;
    offer(param0: Object): boolean;
    poll(param0: number, param1: TimeUnit): Object;
}
