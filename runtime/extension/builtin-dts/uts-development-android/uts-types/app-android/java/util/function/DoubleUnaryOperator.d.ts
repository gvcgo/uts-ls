import Class from '../../../java/lang/Class';
export default interface DoubleUnaryOperator {
    andThen(param0: DoubleUnaryOperator): DoubleUnaryOperator;
    applyAsDouble(param0: number): number;
    compose(param0: DoubleUnaryOperator): DoubleUnaryOperator;
    static identity(): DoubleUnaryOperator;
}
