import Class from '../../../java/lang/Class';
export default interface IntConsumer {
    andThen(param0: IntConsumer): IntConsumer;
    accept(param0: number): void;
}
