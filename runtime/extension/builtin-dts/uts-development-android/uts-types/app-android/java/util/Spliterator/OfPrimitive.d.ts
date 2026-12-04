import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Spliterator from '../../../java/util/Spliterator';
export default interface OfPrimitive<T, S, R> extends Spliterator {
    forEachRemaining(param0: Object): void;
    trySplit(): OfPrimitive<any, any, any>;
    tryAdvance(param0: Object): boolean;
    trySplit(): Spliterator<any>;
}
