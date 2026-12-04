import BiFunction from '../../../java/util/function/BiFunction';
import Class from '../../../java/lang/Class';
import Comparator from '../../../java/util/Comparator';
export default interface BinaryOperator<T> extends BiFunction {
    static maxBy<T>(param0: Comparator<any>): BinaryOperator<any>;
    static minBy<T>(param0: Comparator<any>): BinaryOperator<any>;
}
