import Consumer from '../../../java/util/function/Consumer';
import PrimitiveIterator from '../../../java/util/PrimitiveIterator';
import Long from '../../../java/lang/Long';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import LongConsumer from '../../../java/util/function/LongConsumer';
export default interface OfLong extends PrimitiveIterator {
    forEachRemaining(param0: Object): void;
    next(): Object;
    nextLong(): number;
    forEachRemaining(param0: LongConsumer): void;
    forEachRemaining(param0: Consumer<any>): void;
    next(): Long;
}
