import LongStream from '../../../../java/util/stream/LongStream';
import Class from '../../../../java/lang/Class';
import LongConsumer from '../../../../java/util/function/LongConsumer';
export default interface Builder extends LongConsumer {
    accept(param0: number): void;
    add(param0: number): Builder;
    build(): LongStream;
}
