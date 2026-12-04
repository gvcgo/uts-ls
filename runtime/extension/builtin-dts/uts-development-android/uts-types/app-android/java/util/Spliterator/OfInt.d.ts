import Consumer from '../../../java/util/function/Consumer';
import IntConsumer from '../../../java/util/function/IntConsumer';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Spliterator from '../../../java/util/Spliterator';
import OfPrimitive from '../../../java/util/Spliterator/OfPrimitive';
export default interface OfInt extends OfPrimitive {
    forEachRemaining(param0: IntConsumer): void;
    forEachRemaining(param0: Object): void;
    tryAdvance(param0: Consumer<any>): boolean;
    trySplit(): OfPrimitive<any, any, any>;
    tryAdvance(param0: IntConsumer): boolean;
    tryAdvance(param0: Object): boolean;
    trySplit(): Spliterator<any>;
    forEachRemaining(param0: Consumer<any>): void;
    trySplit(): OfInt;
}
