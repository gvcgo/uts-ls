import Consumer from '../../../java/util/function/Consumer';
import PrimitiveIterator from '../../../java/util/PrimitiveIterator';
import IntConsumer from '../../../java/util/function/IntConsumer';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Integer from '../../../java/lang/Integer';
export default interface OfInt extends PrimitiveIterator {
    forEachRemaining(param0: IntConsumer): void;
    forEachRemaining(param0: Object): void;
    next(): Object;
    next(): Integer;
    nextInt(): number;
    forEachRemaining(param0: Consumer<any>): void;
}
