import IntStream from '../../../../java/util/stream/IntStream';
import IntConsumer from '../../../../java/util/function/IntConsumer';
import Class from '../../../../java/lang/Class';
export default interface Builder extends IntConsumer {
    build(): IntStream;
    accept(param0: number): void;
    add(param0: number): Builder;
}
