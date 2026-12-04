import Consumer from '../../../java/util/function/Consumer';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Spliterator from '../../../java/util/Spliterator';
import OfPrimitive from '../../../java/util/Spliterator/OfPrimitive';
import LongConsumer from '../../../java/util/function/LongConsumer';
export default interface OfLong extends OfPrimitive {
    forEachRemaining(param0: Object): void;
    tryAdvance(param0: Consumer<any>): boolean;
    trySplit(): OfPrimitive<any, any, any>;
    tryAdvance(param0: Object): boolean;
    trySplit(): OfLong;
    trySplit(): Spliterator<any>;
    tryAdvance(param0: LongConsumer): boolean;
    forEachRemaining(param0: LongConsumer): void;
    forEachRemaining(param0: Consumer<any>): void;
}
