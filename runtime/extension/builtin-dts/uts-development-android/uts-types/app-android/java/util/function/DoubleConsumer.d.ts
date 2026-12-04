import Class from '../../../java/lang/Class';
export default interface DoubleConsumer {
    accept(param0: number): void;
    andThen(param0: DoubleConsumer): DoubleConsumer;
}
