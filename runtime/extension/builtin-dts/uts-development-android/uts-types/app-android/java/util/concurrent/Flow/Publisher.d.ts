import Subscriber from '../../../../java/util/concurrent/Flow/Subscriber';
import Class from '../../../../java/lang/Class';
export default interface Publisher<T> {
    subscribe(param0: Subscriber<any>): void;
}
