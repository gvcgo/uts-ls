import Consumer from '../../../java/util/function/Consumer';
import PrimitiveIterator from '../../../java/util/PrimitiveIterator';
import Double from '../../../java/lang/Double';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import DoubleConsumer from '../../../java/util/function/DoubleConsumer';
export default interface OfDouble extends PrimitiveIterator {
    forEachRemaining(param0: Object): void;
    next(): Object;
    nextDouble(): number;
    forEachRemaining(param0: DoubleConsumer): void;
    forEachRemaining(param0: Consumer<any>): void;
    next(): Double;
}
