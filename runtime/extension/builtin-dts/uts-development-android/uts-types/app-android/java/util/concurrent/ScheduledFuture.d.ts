import Future from '../../../java/util/concurrent/Future';
import Class from '../../../java/lang/Class';
import Delayed from '../../../java/util/concurrent/Delayed';
export default interface ScheduledFuture<V> extends Delayed, Future {
}
