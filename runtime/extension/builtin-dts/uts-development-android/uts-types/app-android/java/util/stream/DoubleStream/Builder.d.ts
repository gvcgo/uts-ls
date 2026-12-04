import Class from '../../../../java/lang/Class';
import DoubleConsumer from '../../../../java/util/function/DoubleConsumer';
import DoubleStream from '../../../../java/util/stream/DoubleStream';
export default interface Builder extends DoubleConsumer {
    build(): DoubleStream;
    accept(param0: number): void;
    add(param0: number): Builder;
}
