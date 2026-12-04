import Class from '../../../java/lang/Class';
export default interface LongConsumer {
    accept(param0: number): void;
    andThen(param0: LongConsumer): LongConsumer;
}
