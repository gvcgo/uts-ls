import RunnableFuture from '../../../java/util/concurrent/RunnableFuture';
import ScheduledFuture from '../../../java/util/concurrent/ScheduledFuture';
import Class from '../../../java/lang/Class';
export default interface RunnableScheduledFuture<V> extends RunnableFuture, ScheduledFuture {
    isPeriodic(): boolean;
}
