import Class from '../../../java/lang/Class';
export default interface LongUnaryOperator {
    andThen(param0: LongUnaryOperator): LongUnaryOperator;
    compose(param0: LongUnaryOperator): LongUnaryOperator;
    applyAsLong(param0: number): number;
    static identity(): LongUnaryOperator;
}
