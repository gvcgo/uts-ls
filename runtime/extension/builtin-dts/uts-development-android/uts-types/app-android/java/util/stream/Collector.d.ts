import BiConsumer from '../../../java/util/function/BiConsumer';
import Set from '../../../java/util/Set';
import { Characteristics } from '../../../java/util/stream/Collector/Characteristics';
import Class from '../../../java/lang/Class';
import Supplier from '../../../java/util/function/Supplier';
import Function from '../../../java/util/function/Function';
import BinaryOperator from '../../../java/util/function/BinaryOperator';
export default interface Collector<T, A, R> {
    static Characteristics: typeof Characteristics;
    characteristics(): Set<any>;
    accumulator(): BiConsumer<any, any>;
    supplier(): Supplier<any>;
    combiner(): BinaryOperator<any>;
    finisher(): Function<any, any>;
    static of<T, R>(param0: Supplier<any>, param1: BiConsumer<any, any>, param2: BinaryOperator<any>, param3: Characteristics[]): Collector<any, any, any>;
    static of<T, A, R>(param0: Supplier<any>, param1: BiConsumer<any, any>, param2: BinaryOperator<any>, param3: Function<any, any>, param4: Characteristics[]): Collector<any, any, any>;
}
