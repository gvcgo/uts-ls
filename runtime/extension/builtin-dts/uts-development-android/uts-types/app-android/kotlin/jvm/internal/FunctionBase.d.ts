import Function from '../../../kotlin/Function';
import Class from '../../../java/lang/Class';
export default interface FunctionBase<R> extends Function {
    getArity(): number;
}
