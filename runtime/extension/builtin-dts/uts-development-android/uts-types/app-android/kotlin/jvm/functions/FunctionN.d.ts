import Function from '../../../kotlin/Function';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import FunctionBase from '../../../kotlin/jvm/internal/FunctionBase';
export default interface FunctionN<R> extends Function, FunctionBase {
    getArity(): number;
    invoke(param0: Object[]): Object;
}
