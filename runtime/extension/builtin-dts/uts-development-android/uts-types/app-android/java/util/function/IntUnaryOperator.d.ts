import Class from '../../../java/lang/Class';
export default interface IntUnaryOperator {
    applyAsInt(param0: number): number;
    compose(param0: IntUnaryOperator): IntUnaryOperator;
    andThen(param0: IntUnaryOperator): IntUnaryOperator;
    static identity(): IntUnaryOperator;
}
