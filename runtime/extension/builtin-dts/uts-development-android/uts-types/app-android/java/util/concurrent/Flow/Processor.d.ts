import Subscriber from '../../../../java/util/concurrent/Flow/Subscriber';
import Publisher from '../../../../java/util/concurrent/Flow/Publisher';
import Class from '../../../../java/lang/Class';
export default interface Processor<T, R> extends Subscriber, Publisher {
}
