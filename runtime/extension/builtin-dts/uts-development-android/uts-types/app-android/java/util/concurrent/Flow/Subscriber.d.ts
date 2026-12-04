import Throwable from '../../../../java/lang/Throwable';
import Subscription from '../../../../java/util/concurrent/Flow/Subscription';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default interface Subscriber<T> {
    onError(param0: Throwable): void;
    onSubscribe(param0: Subscription): void;
    onNext(param0: Object): void;
    onComplete(): void;
}
