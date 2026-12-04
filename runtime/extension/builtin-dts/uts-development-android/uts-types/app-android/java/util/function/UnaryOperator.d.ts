import Class from '../../../java/lang/Class';
import Function from '../../../java/util/function/Function';
export default interface UnaryOperator<T> extends Function {
    static identity<T>(): UnaryOperator<any>;
}
