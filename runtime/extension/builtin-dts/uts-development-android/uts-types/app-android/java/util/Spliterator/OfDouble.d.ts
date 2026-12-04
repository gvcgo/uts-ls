import Consumer from '../../../java/util/function/Consumer';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import DoubleConsumer from '../../../java/util/function/DoubleConsumer';
import Spliterator from '../../../java/util/Spliterator';
import OfPrimitive from '../../../java/util/Spliterator/OfPrimitive';
export default interface OfDouble extends OfPrimitive {
    forEachRemaining(param0: Object): void;
    tryAdvance(param0: Consumer<any>): boolean;
    trySplit(): OfPrimitive<any, any, any>;
    tryAdvance(param0: Object): boolean;
    forEachRemaining(param0: DoubleConsumer): void;
    trySplit(): OfDouble;
    tryAdvance(param0: DoubleConsumer): boolean;
    trySplit(): Spliterator<any>;
    forEachRemaining(param0: Consumer<any>): void;
}
